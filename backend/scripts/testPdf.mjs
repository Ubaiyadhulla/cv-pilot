import { generateResumePdf }
    from "../src/services/pdfService.js";

import {
    TEMPLATE_IDS
} from "../src/validators/resumeSchema.js";

import {
    mkdir,
    writeFile
} from "node:fs/promises";

import { randomUUID } from "node:crypto";

import process from "node:process";


// Custom resume data for integration testing

const resumeData = {

    templateId: "professional",

    personalDetails: {

        fullName: "Ubaiyadhulla I",

        jobTitle: "Full Stack Developer",

        email: "developer@example.com",

        phone: "9876543210",

        location: "Chennai, India",

        linkedin: "",

        portfolio: ""

    },


    summary:
        "Computer science student interested in building responsive and scalable full-stack applications using React, Node.js and MongoDB.",


    experience: [],


    education: [

        {
            entryId: randomUUID(),

            institution:
                "Crescent Institute of Science and Technology",

            degree: "Bachelor of Technology",

            fieldOfStudy: "Computer Science and Engineering",

            startDate: "2024-07",

            endDate: "2028-05",

            currentlyStudying: true,

            grade: ""
        }

    ],


    skills: [

        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Git",
        "GitHub",
        "Figma"

    ],


    projects: [

        {
            entryId: randomUUID(),

            projectName: "Resumee",

            technologies:
                "React, Zustand, Express, Playwright",

            description: [
                "Developed a resume builder with five resume templates.",
                "Implemented real-time resume preview using Zustand.",
                "Built automated PDF generation using Playwright."
            ].join("\n"),

            githubUrl: "",

            liveUrl: ""

        },

        {
            entryId: randomUUID(),

            projectName: "Prescepto",

            technologies:
                "React, Express, MongoDB",

            description: [
                "Developed a doctor appointment booking application.",
                "Implemented authentication and appointment management."
            ].join("\n"),

            githubUrl: "",

            liveUrl: ""

        }

    ],


    certifications: []

};


async function testPdfGeneration() {

    try {

        await mkdir("./test-output", {

            recursive: true

        });


        for (const templateId of TEMPLATE_IDS) {

            console.log(
                `Generating ${templateId} resume...`
            );


            const pdfBuffer = await generateResumePdf({

                ...resumeData,

                templateId

            });


            if (
                pdfBuffer.subarray(0, 5).toString() !== "%PDF-"
            ) {

                throw new Error("Invalid PDF output");

            }


            await writeFile(

                `./test-output/Ubaiyadhulla-${templateId}.pdf`,

                pdfBuffer

            );


            console.log(
                `${templateId} PDF generated successfully.`
            );

        }


        console.log(
            "All custom resume PDFs generated successfully."
        );


    } catch (error) {

        console.error(error);

        process.exitCode = 1;

    }

}


testPdfGeneration();