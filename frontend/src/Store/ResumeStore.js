import { create } from "zustand";


// Resume sections containing arrays of objects

const entrySections = [
    "experience",
    "education",
    "projects",
    "certifications"
];


// Initial resume data

const createInitialResume = () => ({

    templateId: null,

    personalDetails: {
        fullName: "",
        jobTitle: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        portfolio: ""
    },

    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],

    summary: ""

});


const useResumeStore = create((set) => ({

    // Initial state

    ...createInitialResume(),


    // Update selected template

    setTemplateId: (templateId) =>
        set({ templateId }),


    // Update personal details

    setPersonalDetails: (values) =>
        set((state) => ({

            personalDetails: {
                ...state.personalDetails,
                ...values
            }

        })),


    // Update professional summary

    setSummary: (summary) =>
        set({ summary }),


    // Add a new entry

    addEntry: (section, values) => {

        if (!entrySections.includes(section)) {
            throw new Error(`Invalid resume section: ${section}`);
        }

        const newEntry = {
            ...values,
            entryId: crypto.randomUUID()
        };

        set((state) => ({

            [section]: [
                ...state[section],
                newEntry
            ]

        }));

        return newEntry.entryId;

    },


    // Update an existing entry

    updateEntry: (section, entryId, values) => {

        if (!entrySections.includes(section)) {
            throw new Error(`Invalid resume section: ${section}`);
        }

        set((state) => ({

            [section]: state[section].map((item) =>

                item.entryId === entryId

                    ? {
                        ...item,
                        ...values,
                        entryId
                    }

                    : item

            )

        }));

    },


    // Remove an entry

    removeEntry: (section, entryId) => {

        if (!entrySections.includes(section)) {
            throw new Error(`Invalid resume section: ${section}`);
        }

        set((state) => ({

            [section]: state[section].filter(
                (item) => item.entryId !== entryId
            )

        }));

    },


    // Add skill

    addSkill: (skill) => {

        const trimmedSkill = skill.trim();

        if (!trimmedSkill || trimmedSkill.length > 60) {
            return;
        }

        set((state) => {

            const alreadyExists = state.skills.some(

                (item) =>
                    item.toLowerCase() === trimmedSkill.toLowerCase()

            );

            if (alreadyExists || state.skills.length >= 50) {
                return state;
            }

            return {
                skills: [
                    ...state.skills,
                    trimmedSkill
                ]
            };

        });

    },


    // Remove skill

    removeSkill: (skill) =>
        set((state) => ({

            skills: state.skills.filter(
                (item) => item !== skill
            )

        })),


    // Reset complete resume

    resetResume: () =>
        set(createInitialResume())

}));


export default useResumeStore;