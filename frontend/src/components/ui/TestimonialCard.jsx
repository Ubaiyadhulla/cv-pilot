import { FaStar, FaRegStar } from "react-icons/fa";

function TestimonialCard({ name, role, review, rating }) {
    return (
        <article className="bg-white border border-line rounded-xl p-6 flex flex-col gap-5 h-full hover:shadow-md transition-shadow duration-300">

            {/* Star rating */}

            {rating != null && (
                <div
                    className="flex gap-1 text-primary"
                    aria-label={`${rating} out of 5 stars`}
                >
                    {Array.from({ length: 5 }, (_, index) => (
                        index < rating
                            ? <FaStar key={index} aria-hidden="true" />
                            : <FaRegStar key={index} aria-hidden="true" />
                    ))}
                </div>
            )}

            {/* User review */}

            <p className="font-body text-base leading-relaxed flex-1">
                “{review}”
            </p>

            {/* Divider */}

            <hr className="border-line" />

            {/* User information */}

            <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-canvas flex items-center justify-center font-semibold">
                    {name.charAt(0).toUpperCase()}
                </div>

                <div>
                    <h3 className="font-body font-semibold">
                        {name}
                    </h3>

                    <p className="text-sm text-gray-500">
                        {role}
                    </p>
                </div>

            </div>

        </article>
    )
}

export default TestimonialCard