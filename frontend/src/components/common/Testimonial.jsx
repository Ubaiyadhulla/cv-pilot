import Container from "../ui/Container";
import TestimonialCard from "../ui/TestimonialCard";

const sampleReviews = [
    {
        id: 1,
        name: "Ram",
        role: "College Student",
        rating: 5,
        review: "I didn't have work experience. Adding my projects helped me build a complete resume."
    },
    {
        id: 2,
        name: "Priya",
        role: "Fresher",
        rating: 5,
        review: "The resume creation process was simple and easy to understand."
    },
    {
        id: 3,
        name: "Arun",
        role: "Software Developer",
        rating: 5,
        review: "I liked the clean templates and the free PDF download."
    }
];

function Testimonials({ reviews = [] }) {

    const isDemo =
        import.meta.env.DEV && reviews.length === 0;

    const displayedReviews =
        isDemo ? sampleReviews : reviews;

    if (displayedReviews.length === 0) return null;

    return (
        <section id="testimonials" className="bg-canvas py-16 md:py-24">

            <Container>

                {/* Heading */}

                <div className="text-center mb-12 space-y-3">

                    <h2 className="font-heading text-3xl md:text-4xl font-bold">
                        What our users say
                    </h2>

                    <p className="font-body text-gray-500">
                        Hear from people who build their resumes with Resumee.
                    </p>

                    {isDemo && (
                        <p className="text-xs text-gray-500">
                            Sample reviews — development preview
                        </p>
                    )}

                </div>

                {/* Review cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

                    {displayedReviews.slice(0, 3).map((item) => (

                        <TestimonialCard
                            key={item.id || item._id}
                            name={item.name}
                            role={item.role}
                            review={item.review}
                            rating={item.rating}
                        />

                    ))}

                </div>

                {/* Share experience */}

                <div className="flex justify-center mt-10">

                    <a
                        href="#feedback"
                        className="border border-primary text-primary px-6 py-3 rounded-button hover:bg-primary/10 transition-colors"
                    >
                        Share your experience
                    </a>

                </div>

            </Container>

        </section>
    )
}

export default Testimonials