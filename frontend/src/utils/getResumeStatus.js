import {

    personalDetailsSchema,
    experienceFormSchema,
    educationFormSchema,
    skillsFormSchema,
    projectsFormSchema,
    summarySchema,
    resumeSchema

} from "../validations/resumeSchema";

import { templates } from "../data/TemplateData";


function getResumeStatus(resume) {

    const {

        templateId,
        personalDetails,
        experience,
        education,
        skills,
        projects,
        summary

    } = resume;


    // Check selected template

    const selectedTemplate = templates.find(

        (template) => template.id === templateId

    );


    // Validate personal details

    const contactResult = personalDetailsSchema.safeParse(
        personalDetails
    );


    // Validate experience

    const experienceResult = experienceFormSchema.safeParse({

        experience

    });


    // Validate education

    const educationResult = educationFormSchema.safeParse({

        education

    });


    // Validate skills

    const skillsResult = skillsFormSchema.safeParse({

        skills

    });


    // Validate projects

    const projectsResult = projectsFormSchema.safeParse({

        projects

    });


    // Validate summary

    const summaryResult = summarySchema.safeParse({

        summary

    });


    // Get optional section status

    const getOptionalStatus = (hasData, isValid) => {

        if (!hasData) {

            return "optional";

        }

        return isValid ? "completed" : "incomplete";

    };


    // Section checklist

    const sections = [

        {
            label: "Contact Information",

            path: "/builder/contact",

            status: contactResult.success
                ? "completed"
                : "incomplete"
        },

        {
            label: "Experience",

            path: "/builder/experience",

            status: getOptionalStatus(
                experience.length > 0,
                experienceResult.success
            )
        },

        {
            label: "Education",

            path: "/builder/education",

            status: getOptionalStatus(
                education.length > 0,
                educationResult.success
            )
        },

        {
            label: "Skills & Projects",

            path: "/builder/skills",

            status: getOptionalStatus(
                skills.length > 0 || projects.length > 0,
                skillsResult.success && projectsResult.success
            )
        },

        {
            label: "Summary",

            path: "/builder/summary",

            status: getOptionalStatus(
                summary.trim().length > 0,
                summaryResult.success
            )
        }

    ];


    // Validate entire resume

    const resumeResult = resumeSchema.safeParse(resume);


    // Find incomplete sections

    const incompleteSections = sections.filter(

        (section) => section.status === "incomplete"

    );


    // Final status

    const isReady = Boolean(selectedTemplate)
        && resumeResult.success
        && incompleteSections.length === 0;


    return {

        selectedTemplate,

        sections,

        incompleteSections,

        isReady,

        validatedResume: resumeResult.success
            ? resumeResult.data
            : null

    };

}


export default getResumeStatus;