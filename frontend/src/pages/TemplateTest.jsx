import { useState } from "react";

import { sampleResume } from "../data/sampleResume";

import { templates } from "../data/TemplateData";

import TemplateRenderer from "../components/builder/TemplateRenderer";

import {
    DEFAULT_TEMPLATE_ID,
    isValidTemplate
} from "../components/templates/templateRegistry";


function TemplateTest() {

    const [templateId, setTemplateId] = useState(
        DEFAULT_TEMPLATE_ID
    );


    const availableTemplates = templates.filter(
        (template) => isValidTemplate(template.id)
    );


    return (

        <div className="min-h-screen bg-gray-200">

            {/* Testing toolbar */}

            <div className="
                sticky top-0 z-10
                bg-white
                border-b border-line
                shadow-sm
                p-4
            ">

                <h1 className="
                    font-heading
                    text-xl
                    font-semibold
                    text-center
                    mb-4
                ">
                    Resume Template Testing
                </h1>


                {/* Template buttons */}

                <div className="
                    flex flex-wrap
                    justify-center
                    gap-3
                ">

                    {availableTemplates.map((template) => (

                        <button
                            key={template.id}
                            type="button"
                            data-template-id={template.id}
                            onClick={() => setTemplateId(template.id)}
                            aria-pressed={templateId === template.id}
                            className={`
                                px-5 py-2
                                rounded-button
                                text-sm
                                font-medium
                                border
                                transition-colors
                                duration-200

                                ${templateId === template.id
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white text-ink border-line hover:border-primary"
                                }
                            `}
                        >

                            {template.name}

                        </button>

                    ))}


                    {/* Invalid template test */}

                    <button
                        type="button"
                        onClick={() => setTemplateId("unknown")}
                        className="
                            px-5 py-2
                            rounded-button
                            text-sm
                            border border-error
                            text-error
                        "
                    >
                        Invalid Template
                    </button>

                </div>

            </div>


            {/* Resume preview */}

            <div className="overflow-x-auto p-6">

                <div  data-testid="resume-document" className="w-fit mx-auto bg-white shadow-xl">

                    <TemplateRenderer
                        templateId={templateId}
                        resume={sampleResume}
                    />

                </div>

            </div>

        </div>

    );

}

export default TemplateTest;