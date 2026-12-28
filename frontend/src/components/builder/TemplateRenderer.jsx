import templateRegistry, {
    isValidTemplate
} from "../templates/templateRegistry";


function TemplateRenderer({ templateId, resume }) {

    // Validate template ID

    if (!isValidTemplate(templateId)) {

        return (
            <p className="text-center text-error">
                Selected template is unavailable.
            </p>
        );

    }


    // Access existing component reference

    const SelectedTemplate = templateRegistry[templateId];


    // Render selected template

    return <SelectedTemplate resume={resume} />;

}

export default TemplateRenderer;