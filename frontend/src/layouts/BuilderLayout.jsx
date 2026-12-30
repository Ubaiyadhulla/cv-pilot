import { useEffect } from "react";

import DraftSaveStatus from "../components/builder/DraftSaveStatus";

import {
    Outlet,
    Link,
    useSearchParams
} from "react-router";

import BuilderSidebar from "../components/builder/BuilderSidebar";
import ResumePreview from "../components/builder/ResumePreview";

import useResumeStore from "../store/resumeStore";

import {
    DEFAULT_TEMPLATE_ID,
    isValidTemplate
} from "../components/templates/templateRegistry";

import logo from "../assets/logos/logo.png";


function BuilderLayout() {

    // Read URL query parameters

    const [searchParams, setSearchParams] = useSearchParams();

    const templateId = searchParams.get("template");


    // Get Zustand action

    const setTemplateId = useResumeStore(
        (state) => state.setTemplateId
    );


    // Resolve the active template

    const activeTemplateId = isValidTemplate(templateId)
        ? templateId
        : DEFAULT_TEMPLATE_ID;


    // Synchronize URL and Zustand

    useEffect(() => {

        if (templateId !== activeTemplateId) {

            const updatedParams = new URLSearchParams(searchParams);

            updatedParams.set("template", activeTemplateId);

            setSearchParams(updatedParams, {
                replace: true
            });

        }

        setTemplateId(activeTemplateId);

    }, [
        templateId,
        activeTemplateId,
        searchParams,
        setSearchParams,
        setTemplateId
    ]);


    return (

        <div className="min-h-screen bg-canvas">

            {/* Builder header */}

               {/* Builder header */}

<header className="
    border-b border-line
    flex items-center justify-between
    flex-wrap
    gap-4
    px-4 md:px-8
    py-4
">

    {/* Logo */}

    <Link to="/">

        <img
            src={logo}
            alt="Resumee"
            className="w-32"
        />

    </Link>


    {/* Automatic saving status */}

    <div className="
        order-3 md:order-2
        w-full md:w-auto
    ">

        <DraftSaveStatus />

    </div>


    {/* Change template */}

    <Link
        to="/templates"
        className="
            order-2 md:order-3
            text-primary
            text-sm
            font-medium
            hover:underline
        "
    >

        Change Template

    </Link>

</header>


            {/* Main builder layout */}

            <main className="
                grid
                grid-cols-1
                lg:grid-cols-[250px_minmax(0,1fr)_minmax(0,1fr)]
                gap-6
                max-w-[1600px]
                mx-auto
                p-4 md:p-8
                items-start
            ">

                {/* Left - Sidebar */}

                <BuilderSidebar />


                {/* Center - Dynamic form */}

                <section className="min-w-0">

                    <Outlet />

                </section>


                {/* Right - Live preview */}

                <div className="
                    min-w-0
                    self-start
                    lg:sticky
                    lg:top-6
                ">

                    <ResumePreview />

                </div>

            </main>

        </div>

    );

}

export default BuilderLayout;