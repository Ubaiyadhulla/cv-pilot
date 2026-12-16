import Container from "../ui/Container";

import chooseTemplate from "../../assets/images/features/step1.png";
import fillDetails from "../../assets/images/features/step2.png";
import downloadResume from "../../assets/images/features/step3.png";

function HowItWorks() {

    const steps = [
        {
            id: 1,
            title: "Choose a template",
            description: "Start with a layout that recruiter systems can read. More templates are on the way.",
            image: chooseTemplate
        },
        {
            id: 2,
            title: "Fill in your details",
            description: "Four short sections: personal details, education and skills, projects, and internships or hackathons. The preview updates as you type.",
            image: fillDetails
        },
        {
            id: 3,
            title: "Download your final CV",
            description: "Create a free account with just an email and password, then download your PDF. No card, no watermark.",
            image: downloadResume
        }
    ];

    return (
        <section id="how-it-works" className="bg-canvas py-16 md:py-24">

            <Container>

                {/* Section heading */}

                <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-16">
                    Create your resume in 3 steps
                </h2>

                {/* Steps container */}

                <div className="max-w-5xl mx-auto border-l-4 border-dark pl-5 md:pl-12 space-y-12">

                    {steps.map((step) => (

                        <div
                            key={step.id}
                            className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12"
                        >

                            {/* Left side - Content */}

                            <div className="space-y-4">

                                <div className="w-14 h-14 bg-primary text-white flex items-center justify-center rounded-sm font-heading text-3xl">

                                    {step.id}

                                </div>

                                <h3 className="font-heading text-2xl font-semibold">

                                    {step.title}

                                </h3>

                                <p className="font-body text-base max-w-sm leading-relaxed">

                                    {step.description}

                                </p>

                            </div>

                            {/* Right side - Image */}

                            <div className="flex justify-center md:justify-end">

                                <img
                                    src={step.image}
                                    alt=""
                                    loading="lazy"
                                    className="w-full max-w-xs h-auto object-contain"
                                />

                            </div>

                        </div>

                    ))}

                </div>

            </Container>

        </section>
    )
}

export default HowItWorks