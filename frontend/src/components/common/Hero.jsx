import Container from "../ui/Container";
import Button from "../ui/Button";

import resumeFront from "../../assets/images/Resumes/resume1.avif";
import resumeBack from "../../assets/images/Resumes/resume2.avif";

function Hero() {
    return (
        <section className="bg-canvas">

            <Container className="py-12 md:py-20">

                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

                    {/* Left side - Hero content */}

                    <div className="space-y-6">

                        <h1 className="font-heading text-4xl lg:text-5xl  font-bold leading-tight">
                            The Free CV builder for every
                            stage of your career.
                        </h1>

                        <p className="font-body text-base lg:text-lg leading-relaxed">
                            Start in one click, add your projects,
                            and download a clean, ATS-friendly PDF.
                            No card, no watermark, no sign-up until
                            you download.
                        </p>

                        <div className="flex flex-wrap gap-6">

                            <Button variant="outline">
                                Create cv
                            </Button>

                            <Button>
                                Update cv
                            </Button>

                        </div>

                    </div>

                    {/* Right side - Resume animation */}

                    <div className="relative isolate w-full max-w-lg aspect-[5/4] mx-auto hidden md:block">

                        <img
                            src={resumeFront}
                            alt="Professional resume template"
                            className="resume-card resume-one"
                        />

                        <img
                            src={resumeBack}
                            alt="Alternative resume template"
                            className="resume-card resume-two"
                        />

                    </div>

                </div>

            </Container>

        </section>
    )
}

export default Hero