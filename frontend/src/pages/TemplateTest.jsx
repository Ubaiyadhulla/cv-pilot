import { useState } from "react";

import { sampleResume } from "../data/sampleResume";

import TemplateRenderer from "../components/builder/TemplateRenderer";


function TemplateTest() {

    const [templateId, setTemplateId] = useState("classic");


    return (

        <div className="min-h-screen bg-gray-200 p-6">

            {/* Template switching controls */}

            <div className="
                flex flex-wrap
                justify-center
                gap-4 mb-6
            ">

                <button
                    type="button"
                    onClick={() => setTemplateId("classic")}
                    className={`px-5 py-2 rounded-button
                        ${templateId === "classic"
                            ? "bg-primary text-white"
                            : "bg-white text-ink"
                        }`}
                >
                    Classic
                </button>

                <button
                    type="button"
                    onClick={() => setTemplateId("modern")}
                    className={`px-5 py-2 rounded-button
                        ${templateId === "modern"
                            ? "bg-primary text-white"
                            : "bg-white text-ink"
                        }`}
                >
                    Modern
                </button>

                <button
                    type="button"
                    onClick={() => setTemplateId("unknown")}
                    className="
                        px-5 py-2
                        rounded-button
                        bg-white text-error
                    "
                >
                    Invalid Template
                </button>

            </div>


            {/* Resume preview */}

            <div className="overflow-x-auto">

                <div className="w-fit mx-auto shadow-xl">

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