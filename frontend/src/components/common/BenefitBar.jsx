import Container from "../ui/Container";

function BenefitsBar() {

    const benefits = [
        {
            title: "Free",
            description: "PDF download, no card"
        },
        {
            title: "1 click",
            description: "to start, no sign-up"
        },
        {
            title: "ATS-friendly",
            description: "clean single-column layout"
        }
    ];

    return (
        <section className="py-4">

            <Container>

                <div className="bg-dark text-white rounded-sm grid grid-cols-1 md:grid-cols-3 gap-6 py-8 px-6">

                    {benefits.map((benefit) => (
                        <div
                            key={benefit.title}
                            className="mx-auto text-center md:text-left"
                        >
                            <h2 className="font-heading text-2xl font-semibold">
                                {benefit.title}
                            </h2>

                            <p className="font-body text-sm text-white/70">
                                {benefit.description}
                            </p>
                        </div>
                    ))}

                </div>

            </Container>

        </section>
    )
}

export default BenefitsBar