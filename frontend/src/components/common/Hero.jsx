import Container from "../ui/Container";
import Button from "../ui/Button";

import { useNavigate } from "react-router";

import { templates } from "../../data/TemplateData";


// Select hero templates

const frontTemplate = templates.find(
    (template) => template.id === "modern"
);

const backTemplate = templates.find(
    (template) => template.id === "elegant"
);


function Hero() {

    const navigate = useNavigate();


    return (

        <section className="bg-canvas">

            <Container className="py-12 md:py-20">

                <div className="
                    grid grid-cols-1
                    md:grid-cols-2
                    items-center
                    gap-10
                ">

                    {/* Left side - Hero content */}

                    <div className="space-y-6">

                        <h1 className="
                            font-heading
                            text-4xl
                            lg:text-5xl
                            font-bold
                            leading-tight
                        ">
                            The free CV builder for every
                            stage of your career.
                        </h1>


                        <p className="
                            font-body
                            text-base
                            lg:text-lg
                            leading-relaxed
                        ">
                            Start in one click, add your projects,
                            and download a clean, ATS-friendly PDF.
                            No card, no watermark, no sign-up until
                            you download.
                        </p>


                        <div className="flex flex-wrap gap-6">

                            <Button
                                variant="outline"
                                onClick={() => navigate("/templates")}
                            >
                                Create CV
                            </Button>

                            <Button>
                                Update CV
                            </Button>

                        </div>

                    </div>


                    {/* Right side - Resume animation */}

                    {/* Right side - Resume animation */}

<div className="
    hidden
    md:flex
    items-center
    justify-center
    w-full
    min-w-0
    self-center
">

    <div className="hero-resume-container">

        {frontTemplate && (

            <img
                src={frontTemplate.image}
                alt={`${frontTemplate.name} resume template`}
                className="resume-card resume-one"
                width={800}
                height={1131}
                fetchPriority="high"
            />

        )}

        {backTemplate && (

            <img
                src={backTemplate.image}
                alt={`${backTemplate.name} resume template`}
                className="resume-card resume-two"
                width={800}
                height={1131}
            />

        )}

    </div>

</div>

                </div>

            </Container>

        </section>

    );

}

export default Hero;