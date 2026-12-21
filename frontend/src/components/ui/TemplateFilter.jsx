const filters = [
    { id: "all", name: "All Templates" },
    { id: "classic", name: "Classic Templates" },
    { id: "photo", name: "Photo Templates" },
    { id: "modern", name: "Modern Templates" }
];

function TemplateFilter({ activeFilter, setActiveFilter }) {

    return (
        <div className="flex flex-wrap justify-center gap-4">

            {filters.map((filter) => (

                <button
                    key={filter.id}
                    type="button"
                    aria-pressed={activeFilter === filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`font-body text-sm border rounded-full px-5 py-2 transition-colors duration-300 cursor-pointer
                        ${activeFilter === filter.id
                            ? "border-primary text-primary"
                            : "border-dark text-dark hover:border-primary"
                        }`}
                >
                    {filter.name}
                </button>

            ))}

        </div>
    )
}

export default TemplateFilter