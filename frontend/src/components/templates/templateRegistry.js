import ClassicTemplate from "./ClassicTemplate";
import ModernTemplate from "./ModernTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import MinimalTemplate from "./MinimalTemplate";
import ElegantTemplate from "./ElegantTemplate";


// Default template

export const DEFAULT_TEMPLATE_ID = "classic";


// Registered resume templates

const templateRegistry = Object.freeze({

    classic: ClassicTemplate,

    modern: ModernTemplate,

    professional: ProfessionalTemplate,

    minimal: MinimalTemplate,

    elegant: ElegantTemplate

});


// Check whether a template exists

export function isValidTemplate(templateId) {

    return Object.hasOwn(templateRegistry, templateId);

}


// Get template component

export function getTemplateComponent(templateId) {

    if (!isValidTemplate(templateId)) {
        return null;
    }

    return templateRegistry[templateId];

}


export default templateRegistry;