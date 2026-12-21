import { Link } from "react-router";

function TemplateCard({ template }) {
    return (
        <article className="space-y-3">

            <div className="group relative overflow-hidden border border-line rounded-lg bg-white">

                <img
                    src={template.image}
                    alt={`${template.name} resume template`}
                    className="w-full aspect-[210/297] object-contain transition-opacity duration-300 group-hover:opacity-50 group-focus-within:opacity-50"
                    loading="lazy"
                />

                <Link
                    to={`/builder/contact?template=${template.id}`}
                    className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
                >
                    <span className="bg-primary text-white px-6 py-3 rounded-button">
                        Select
                    </span>
                </Link>

            </div>

            <h3 className="font-body font-medium text-center">
                {template.name}
            </h3>

        </article>
    )
}

export default TemplateCard