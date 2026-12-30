import { z } from "zod";


// Personal details draft

const personalDetailsDraftSchema = z.object({

    fullName: z.string(),

    jobTitle: z.string(),

    email: z.string(),

    phone: z.string(),

    location: z.string(),

    linkedin: z.string(),

    portfolio: z.string()

});


// Experience draft

const experienceDraftSchema = z.object({

    entryId: z.uuid(),

    company: z.string(),

    jobTitle: z.string(),

    location: z.string().optional(),

    startDate: z.string(),

    endDate: z.string().optional(),

    currentlyWorking: z.boolean(),

    description: z.string().optional()

});


// Education draft

const educationDraftSchema = z.object({

    entryId: z.uuid(),

    institution: z.string(),

    degree: z.string(),

    fieldOfStudy: z.string().optional(),

    startDate: z.string(),

    endDate: z.string().optional(),

    currentlyStudying: z.boolean(),

    grade: z.string().optional()

});


// Project draft

const projectDraftSchema = z.object({

    entryId: z.uuid(),

    projectName: z.string(),

    technologies: z.string().optional(),

    description: z.string(),

    githubUrl: z.string().optional(),

    liveUrl: z.string().optional()

});


// Certification draft

const certificationDraftSchema = z.object({

    entryId: z.uuid(),

    name: z.string(),

    issuer: z.string(),

    issueDate: z.string().optional(),

    credentialUrl: z.string().optional()

});


// Complete resume draft

export const resumeDraftSchema = z.object({

    templateId: z.enum([
        "classic",
        "modern",
        "professional",
        "minimal",
        "elegant"
    ]).nullable(),

    personalDetails: personalDetailsDraftSchema,

    experience: z.array(experienceDraftSchema),

    education: z.array(educationDraftSchema),

    projects: z.array(projectDraftSchema),

    certifications: z.array(certificationDraftSchema),

    skills: z.array(z.string()),

    summary: z.string()

});