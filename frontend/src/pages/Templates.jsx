import { useState, useEffect } from "react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Container from "../components/ui/Container";
import TemplateCard from "../components/ui/TemplateCard";
import TemplateFilter from "../components/ui/TemplateFilter";

import { templates } from "../data/TemplateData.js";

function Templates() {

    const [activeFilter, setActiveFilter] = useState("all");

    // Scroll to top when entering the page

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Filter templates based on selected category

    const filteredTemplates =
        activeFilter === "all"
            ? templates
            : templates.filter((template) =>
                template.categories.includes(activeFilter)
            );

    return (
        <div className="min-h-screen bg-canvas">

            <Navbar />

            <main>

                <Container className="py-12 md:py-16">

                    {/* Page heading */}

                    <div className="text-center space-y-5 max-w-2xl mx-auto">

                        <h1 className="font-heading text-3xl md:text-4xl font-bold">
                            Choose a Resume Template
                        </h1>

                        <p className="font-body text-base leading-relaxed">
                            Select one of our expertly designed resume
                            templates to kickstart your job application.
                            Try out one of our free resume templates to
                            make an impressive resume and land your dream
                            job in no time!
                        </p>

                    </div>

                    {/* Template filter buttons */}

                    <div className="mt-8">

                        <TemplateFilter
                            activeFilter={activeFilter}
                            setActiveFilter={setActiveFilter}
                        />

                    </div>

                    {/* Resume template cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-16 max-w-6xl mx-auto">

                        {filteredTemplates.map((template) => (

                            <TemplateCard
                                key={template.id}
                                template={template}
                            />

                        ))}

                    </div>

                    {/* Empty category message */}

                    {filteredTemplates.length === 0 && (

                        <p className="text-center text-gray-500 py-12">
                            No templates available in this category yet.
                        </p>

                    )}

                </Container>

            </main>

            <Footer />

        </div>
    )
}

export default Templates