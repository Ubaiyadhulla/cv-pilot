import classicImage from "../assets/images/thumbnails/classic.webp";

import modernImage from "../assets/images/thumbnails/modern.webp";

import professionalImage from "../assets/images/thumbnails/professional.webp";

import minimalImage from "../assets/images/thumbnails/minimal.webp";

import elegantImage from "../assets/images/thumbnails/elegant.webp";


export const templates = [

    {
        id: "classic",
        name: "Classic",
        image: classicImage,
        categories: ["classic"]
    },

    {
        id: "modern",
        name: "Modern",
        image: modernImage,
        categories: ["modern"]
    },

    {
        id: "professional",
        name: "Professional",
        image: professionalImage,
        categories: ["classic"]
    },

    {
        id: "minimal",
        name: "Minimal",
        image: minimalImage,
        categories: ["modern"]
    },

    {
        id: "elegant",
        name: "Elegant",
        image: elegantImage,
        categories: ["classic"]
    }

];