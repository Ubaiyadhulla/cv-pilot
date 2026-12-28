import ClassicTemplate from "./ClassicTemplate";
import ModernTemplate from "./ModernTemplate";


// Default template

export const DEFAULT_TEMPLATE_ID = "classic";


// Registered templates

const templateRegistry = Object.freeze({

    classic: ClassicTemplate,

    modern: ModernTemplate

});


// Get template component

export function getTemplateComponent(templateId) {

    if (!Object.hasOwn(templateRegistry, templateId)) {
        return null;
    }

    return templateRegistry[templateId];

}


// Check whether a template is available

export function isValidTemplate(templateId) {

    return Object.hasOwn(templateRegistry, templateId);

}


export default templateRegistry;