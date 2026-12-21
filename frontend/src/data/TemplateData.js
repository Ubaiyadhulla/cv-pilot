import template1 from "../assets/images/Resumes/resume1.avif";
import template2 from "../assets/images/Resumes/resume2.avif";
import template3 from "../assets/images/Resumes/resume3.png";
import template4 from "../assets/images/Resumes/resume4.avif";
import template5 from "../assets/images/Resumes/resume5.avif";

export const templates = [
    {
        id: "classic",
        name: "Classic",
        image: template1,
        categories: ["classic"]
    },
    {
        id: "modern",
        name: "Modern",
        image: template2,
        categories: ["modern"]
    },
    {
        id: "professional",
        name: "Professional",
        image: template3,
        categories: ["classic"]
    },
    {
        id: "minimal",
        name: "Minimal",
        image: template4,
        categories: ["modern"]
    },
    {
        id: "elegant",
        name: "Elegant",
        image: template5,
        categories: ["classic", "photo"]
    }
];