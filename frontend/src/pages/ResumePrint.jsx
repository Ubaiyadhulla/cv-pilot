import { useSearchParams } from "react-router";

import TemplateRenderer from "../components/builder/TemplateRenderer";

import {
    DEFAULT_TEMPLATE_ID,
    isValidTemplate
} from "../components/templates/templateRegistry";

import { sampleResume } from "../data/sampleResume";

import { longResume } from "../data/longResume";

import "../styles/resumePrint.css";


function ResumePrint() {

    const [searchParams] = useSearchParams();


    // Read URL parameters

    const templateId = searchParams.get("template");

    const mode = searchParams.get("mode");


    // Validate template

    const activeTemplateId = isValidTemplate(templateId)
        ? templateId
        : DEFAULT_TEMPLATE_ID;


    // Select testing data

    const resume = mode === "long"
        ? longResume
        : sampleResume;


    return (

        <main className="resume-print-document">

            <TemplateRenderer
                templateId={activeTemplateId}
                resume={resume}
            />

        </main>

    );

}

export default ResumePrint;