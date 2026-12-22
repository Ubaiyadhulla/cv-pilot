import { useEffect } from "react";
import { Outlet, Link, useSearchParams } from "react-router";

import BuilderSidebar from "../components/builder/BuilderSidebar";
import ResumePreview from "../components/builder/ResumePreview";

import useResumeStore from "../store/resumeStore";
import { templates } from "../data/TemplateData.js";

import logo from "../assets/logos/logo.png";

function BuilderLayout() {

    const [searchParams] = useSearchParams();

    const templateId = searchParams.get("template");

    const selectedTemplate = templates.find(
        (template) => template.id === templateId
    );

    const setTemplateId = useResumeStore(
        (state) => state.setTemplateId
    );

    useEffect(() => {

        if (selectedTemplate) {
            setTemplateId(selectedTemplate.id);
        }

    }, [selectedTemplate, setTemplateId]);

    if (!selectedTemplate) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">

                <h1>Please select a valid template.</h1>

                <Link to="/templates" className="text-primary">
                    Choose Template
                </Link>

            </div>
        )
    }

    return (
        <div className="min-h-screen bg-canvas">

            {/* Builder header */}

            <header className="border-b border-line flex items-center justify-between px-4 md:px-8 py-4">

                <Link to="/">
                    <img
                        src={logo}
                        alt="Resumee"
                        className="w-32"
                    />
                </Link>

                <Link
                    to="/templates"
                    className="text-primary text-sm font-medium"
                >
                    Change Template
                </Link>

            </header>

            {/* Main builder layout */}

<main
    className="
        grid
        grid-cols-1
        lg:grid-cols-[250px_minmax(0,1fr)_minmax(0,1fr)]
        gap-6
        max-w-[1600px]
        mx-auto
        p-4
        md:p-8
        items-start
    "
>
                {/* Left - Sidebar */}

                <BuilderSidebar />

                {/* Center - Dynamic form */}

                <section className="min-w-0">

                    <Outlet />

                </section>

                {/* Right - Live preview */}

                <div className="min-w-0 self-start lg:sticky lg:top-6">

                    <ResumePreview />

                </div>

            </main>

        </div>
    )
}

export default BuilderLayout