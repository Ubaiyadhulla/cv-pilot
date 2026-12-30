import { useEffect, useState } from "react";

import TemplateRenderer from "../components/builder/TemplateRenderer";

import {
    isValidTemplate
} from "../components/templates/templateRegistry";

import "../styles/resumePrint.css";


function ResumePdf() {

    const [resume, setResume] = useState(null);

    const [error, setError] = useState(false);


    useEffect(() => {

        const controller = new AbortController();


        async function loadResume() {

            try {

                const response = await fetch(
                    "/api/internal/resume-data",
                    {
                        signal: controller.signal,
                        cache: "no-store"
                    }
                );


                if (!response.ok) {

                    throw new Error(
                        "Unable to load resume data"
                    );

                }


                const data = await response.json();


                if (!isValidTemplate(data.templateId)) {

                    throw new Error(
                        "Invalid resume template"
                    );

                }


                setResume(data);

            } catch (err) {

                if (err.name !== "AbortError") {

                    setError(true);

                }

            }

        }


        loadResume();


        return () => {

            controller.abort();

        };

    }, []);


    // Handle loading failure

    if (error) {

        return (
            <p data-pdf-error="true">
                Unable to render resume.
            </p>
        );

    }


    // Loading state

    if (!resume) {

        return (
            <p>Preparing resume...</p>
        );

    }


    // Render actual resume

    return (

        <main
            className="resume-print-document"
            data-pdf-ready="true"
        >

            <TemplateRenderer
                templateId={resume.templateId}
                resume={resume}
            />

        </main>

    );

}

export default ResumePdf;