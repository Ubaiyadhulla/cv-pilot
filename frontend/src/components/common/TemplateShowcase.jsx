import { useState, useEffect } from "react";
import { Link } from "react-router";
import Container from "../ui/Container";

import template1 from "../../assets/images/Resumes/resume1.avif";
import template2 from "../../assets/images/Resumes/resume2.avif";
import template3 from "../../assets/images/Resumes/resume3.png";
import template4 from "../../assets/images/Resumes/resume4.avif";
import template5 from "../../assets/images/Resumes/resume5.avif";

const templates = [
    { id: "classic", image: template1 },
    { id: "modern", image: template2 },
    { id: "professional", image: template3 },
    { id: "minimal", image: template4 },
    { id: "elegant", image: template5 }
];

function TemplateShowcase() {

    const [activeIndex, setActiveIndex] = useState(2);

    const [isHovered, setIsHovered] = useState(false);

    const [hasFocus, setHasFocus] = useState(false);

    const [isPaused, setIsPaused] = useState(() =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    useEffect(() => {

        if (isHovered || hasFocus || isPaused) return;

        const interval = setInterval(() => {

            setActiveIndex((prev) =>
                (prev + 1) % templates.length
            );

        }, 2800);

        return () => clearInterval(interval);

    }, [isHovered, hasFocus, isPaused]);

    return (
        <section id="templates" className="bg-canvas py-16">

            <Container>

                {/* Section heading */}

                <div className="relative flex flex-col md:flex-row items-center justify-center gap-3">

                    <h2 className="font-heading text-3xl font-semibold">
                        Choose Template
                    </h2>

                    <Link
                        to="/templates"
                        className="md:absolute md:right-0 font-body hover:text-primary transition-colors"
                    >
                        More templates →
                    </Link>

                </div>

                {/* Resume carousel */}

                <div
                    className="template-carousel"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onFocusCapture={() => setHasFocus(true)}
                    onBlurCapture={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                            setHasFocus(false);
                        }
                    }}
                >

                    {templates.map((template, index) => {

                        const position =
                            (index - activeIndex + 7) % 5 - 2;

                        return (
                            <div
                                key={template.id}
                                data-position={position}
                                className="template-card"
                                style={{ "--position": position }}
                            >

                                <img
                                    src={template.image}
                                    alt={`${template.id} resume template`}
                                    className="template-image"
                                />

                                <Link
                                    to={`/builder/contact?template=${template.id}`}
                                    aria-label={`Select ${template.id} template`}
                                    className="template-select bg-primary text-white rounded-button px-5 py-2"
                                >
                                    Select
                                </Link>

                            </div>
                        )
                    })}

                </div>

                {/* Animation pause control */}

                <div className="flex justify-center">

                    <button
                        type="button"
                        onClick={() => setIsPaused((prev) => !prev)}
                        className="text-sm underline underline-offset-4"
                    >
                        {isPaused ? "Play animation" : "Pause animation"}
                    </button>

                </div>

            </Container>

        </section>
    )
}

export default TemplateShowcase