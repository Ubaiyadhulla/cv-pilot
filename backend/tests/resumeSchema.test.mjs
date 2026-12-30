import test from "node:test";

import assert from "node:assert/strict";

import {
    resumeSchema
} from "../src/validators/resumeSchema.js";


// Valid test resume

const validResume = {

    templateId: "professional",

    personalDetails: {

        fullName: "Alex Morgan",

        jobTitle: "Full Stack Developer",

        email: "alex@example.com",

        phone: "9876543210",

        location: "Chennai",

        linkedin: "",

        portfolio: ""

    },

    experience: [],

    education: [],

    skills: ["React", "Node.js"],

    projects: [],

    certifications: [],

    summary: "Full stack developer"

};


// Test 1 - Valid resume

test("Accept valid resume", () => {

    const result = resumeSchema.safeParse(validResume);

    assert.equal(result.success, true);

});


// Test 2 - Invalid template

test("Reject invalid template", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        templateId: "unknown"

    });

    assert.equal(result.success, false);

});


// Test 3 - Invalid email

test("Reject invalid email", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        personalDetails: {

            ...validResume.personalDetails,

            email: "invalid-email"

        }

    });

    assert.equal(result.success, false);

});


// Test 4 - Missing name

test("Reject empty full name", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        personalDetails: {

            ...validResume.personalDetails,

            fullName: ""

        }

    });

    assert.equal(result.success, false);

});


// Test 5 - Duplicate skills

test("Reject duplicate skills", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        skills: ["React", "react"]

    });

    assert.equal(result.success, false);

});


// Test 6 - Excessive summary length

test("Reject oversized summary", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        summary: "A".repeat(1501)

    });

    assert.equal(result.success, false);

});


// Test 7 - Invalid skills type

test("Reject skills submitted as a string", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        skills: "React"

    });

    assert.equal(result.success, false);

});


// Test 8 - Missing resume data

test("Reject empty request body", () => {

    const result = resumeSchema.safeParse({});

    assert.equal(result.success, false);

});


// Test 9 - Trim whitespace

test("Trim unnecessary whitespace", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        personalDetails: {

            ...validResume.personalDetails,

            fullName: "   Alex Morgan   "

        }

    });

    assert.equal(result.success, true);

    assert.equal(
        result.data.personalDetails.fullName,
        "Alex Morgan"
    );

});


// Test 10 - Excessive skills

test("Reject more than 50 skills", () => {

    const result = resumeSchema.safeParse({

        ...validResume,

        skills: Array.from(
            { length: 51 },
            (_, index) => `Skill ${index}`
        )

    });

    assert.equal(result.success, false);

});