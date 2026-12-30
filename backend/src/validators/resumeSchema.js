import {z} from "zod";


// Optional HTTP or HTTPS url 
const optionalUrl = z.string()
    .trim()
    .max(2048, "URL is too long")
    .pipe(
        z.url({
            protocol: /^https?$/,
            error: "Enter a valid URL starting with http:// or https://"
        }).or(z.literal(""))
    )
    .optional();

const monthSchema = z.string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/,"select a valid month and year");

const optionalMonth = monthSchema.or(z.literal("")).optional();



// Personal details

export const personalDetailsSchema = z.object({

    fullName: z.string()
        .trim()
        .min(2, "Enter your full name")
        .max(100, "Maximum 100 characters allowed"),

    jobTitle: z.string()
        .trim()
        .min(2, "Enter your professional title")
        .max(100, "Maximum 100 characters allowed"),

    email: z.string()
        .trim()
        .pipe(z.email("Enter a valid email address")),

    phone: z.string()
        .trim()
        .regex(
            /^\+?[0-9\s()-]+$/,
            "Enter a valid phone number"
        )
        .refine(
            (value) => {
                const digits = value.replace(/\D/g, "");

                return digits.length >= 7 && digits.length <= 15;
            },
            {
                message: "Phone number must contain 7 to 15 digits"
            }
        ),

    location: z.string()
        .trim()
        .max(120, "Maximum 120 characters allowed")
        .optional(),

    linkedin: optionalUrl,

    portfolio: optionalUrl

});


// Individual work experience

export const experienceSchema = z.object({

    entryId: z.uuid().optional(),

    company: z.string()
        .trim()
        .min(1, "Enter company name")
        .max(120, "Maximum 120 characters allowed"),

    jobTitle: z.string()
        .trim()
        .min(2, "Enter job title")
        .max(100, "Maximum 100 characters allowed"),

    location: z.string()
        .trim()
        .max(120, "Maximum 120 characters allowed")
        .optional(),

    startDate: monthSchema,

    endDate: optionalMonth,

    currentlyWorking: z.boolean(),

    description: z.string()
        .trim()
        .max(2000, "Maximum 2000 characters allowed")
        .optional()

})
.refine(
    (data) => data.currentlyWorking || Boolean(data.endDate),
    {
        message: "Select an end date",
        path: ["endDate"]
    }
)
.refine(
    (data) =>
        data.currentlyWorking ||
        !data.endDate ||
        data.endDate >= data.startDate,
    {
        message: "End date cannot be before start date",
        path: ["endDate"]
    }
);


// Entire experience form

export const experienceFormSchema = z.object({

    experience: z.array(experienceSchema)

});


// Individual education

export const educationSchema = z.object({

    entryId: z.uuid().optional(),

    institution: z.string()
        .trim()
        .min(2, "Enter institution name")
        .max(150, "Maximum 150 characters allowed"),

    degree: z.string()
        .trim()
        .min(2, "Enter degree or qualification")
        .max(120, "Maximum 120 characters allowed"),

    fieldOfStudy: z.string()
        .trim()
        .max(120, "Maximum 120 characters allowed")
        .optional(),

    startDate: monthSchema,

    endDate: optionalMonth,

    currentlyStudying: z.boolean(),

    grade: z.string()
        .trim()
        .max(30, "Maximum 30 characters allowed")
        .optional()

})
.refine(
    (data) => data.currentlyStudying || Boolean(data.endDate),
    {
        message: "Select an end date",
        path: ["endDate"]
    }
)
.refine(
    (data) => !data.endDate || data.endDate >= data.startDate,
    {
        message: "End date cannot be before start date",
        path: ["endDate"]
    }
);


// Entire education form

export const educationFormSchema = z.object({

    education: z.array(educationSchema)

});


// Individual project

export const projectSchema = z.object({

    entryId: z.uuid().optional(),

    projectName: z.string()
        .trim()
        .min(2, "Enter project name")
        .max(120, "Maximum 120 characters allowed"),

    technologies: z.string()
        .trim()
        .max(250, "Maximum 250 characters allowed")
        .optional(),

    description: z.string()
        .trim()
        .min(10, "Enter a project description")
        .max(1500, "Maximum 1500 characters allowed"),

    githubUrl: optionalUrl,

    liveUrl: optionalUrl

});


// Entire projects form

export const projectsFormSchema = z.object({

    projects: z.array(projectSchema)

});

// Individual skill

export const skillSchema = z.string()
    .trim()
    .min(1, "Enter a skill")
    .max(60, "Maximum 60 characters allowed");


// Entire skills form

export const skillsFormSchema = z.object({

    skills: z.array(skillSchema)
        .max(50, "Maximum 50 skills allowed")
        .refine(
            (skills) => {

                const normalizedSkills = skills.map(
                    (skill) => skill.toLowerCase()
                );

                return new Set(normalizedSkills).size === skills.length;

            },
            {
                message: "Duplicate skills are not allowed"
            }
        )

});

// Individual certification

export const certificationSchema = z.object({

    entryId: z.uuid().optional(),

    name: z.string()
        .trim()
        .min(2, "Enter certification name")
        .max(150, "Maximum 150 characters allowed"),

    issuer: z.string()
        .trim()
        .min(2, "Enter issuing organization")
        .max(120, "Maximum 120 characters allowed"),

    issueDate: optionalMonth,

    credentialUrl: optionalUrl

});


// Entire certifications form

export const certificationsFormSchema = z.object({

    certifications: z.array(certificationSchema)

});

// Professional summary

export const summarySchema = z.object({

    summary: z.string()
        .trim()
        .max(1500, "Maximum 1500 characters allowed")

});



// Supported resume templates

export const TEMPLATE_IDS = Object.freeze([

    "classic",
    "modern",
    "professional",
    "minimal",
    "elegant"

]);


// Template validation

export const templateIdSchema = z.enum(
    TEMPLATE_IDS,
    {
        error: "Select a valid resume template"
    }
);


// Complete resume validation

export const resumeSchema = z.object({

    templateId: templateIdSchema,

    personalDetails: personalDetailsSchema,

    experience: z.array(experienceSchema)
        .max(
            20,
            "Maximum 20 experience entries allowed"
        ),

    education: z.array(educationSchema)
        .max(
            15,
            "Maximum 15 education entries allowed"
        ),

    projects: z.array(projectSchema)
        .max(
            20,
            "Maximum 20 projects allowed"
        ),

    skills: skillsFormSchema.shape.skills,

    certifications: z.array(certificationSchema)
        .max(
            30,
            "Maximum 30 certifications allowed"
        ),

    summary: summarySchema.shape.summary

});