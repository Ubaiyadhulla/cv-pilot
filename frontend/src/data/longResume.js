import { sampleResume } from "./sampleResume";


export const longResume = {

    ...sampleResume,


    // Generate multiple work experiences

    experience: Array.from(

        { length: 8 },

        (_, index) => ({

            entryId: `experience-${index}`,

            company: `Technology Solutions ${index + 1}`,

            jobTitle: `Software Engineer ${index + 1}`,

            location: "Chennai, India",

            startDate: `${2025 - index}-01`,

            endDate: index === 0
                ? ""
                : `${2025 - index}-12`,

            currentlyWorking: index === 0,

            description: [
                "Developed responsive web applications using React and Tailwind CSS.",
                "Designed and implemented REST APIs using Node.js and Express.",
                "Optimized MongoDB queries to improve application performance.",
                "Collaborated with cross-functional teams to deliver production features.",
                "Implemented authentication and reusable frontend components."
            ].join("\n")

        })

    ),


    // Generate multiple projects

    projects: Array.from(

        { length: 5 },

        (_, index) => ({

            entryId: `project-${index}`,

            projectName: `Full Stack Application ${index + 1}`,

            technologies:
                "React, Node.js, Express, MongoDB",

            description: [
                "Developed a full-stack web application using the MERN stack.",
                "Implemented secure authentication and authorization.",
                "Designed responsive interfaces for desktop and mobile users.",
                "Integrated REST APIs and database operations."
            ].join("\n"),

            githubUrl: "https://github.com/example",

            liveUrl: "https://example.com"

        })

    ),


    // Technical skills

    skills: [

        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Git",
        "GitHub",
        "Docker",
        "REST APIs",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "AWS",
        "Figma",
        "Python",
        "Linux",
        "CI/CD"

    ]

};