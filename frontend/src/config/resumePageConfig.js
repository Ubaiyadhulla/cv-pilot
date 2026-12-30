// A4 document configuration

export const A4_PAGE = Object.freeze({

    width: 210,

    height: 297,

    unit: "mm"

});


// Standard CSS pixel conversion

export const CSS_PIXELS_PER_INCH = 96;

export const MILLIMETERS_PER_INCH = 25.4;


// Convert millimeters to CSS pixels

export function mmToPx(mm) {

    return (
        mm * CSS_PIXELS_PER_INCH
    ) / MILLIMETERS_PER_INCH;

}


// Convert CSS pixels to millimeters

export function pxToMm(px) {

    return (
        px * MILLIMETERS_PER_INCH
    ) / CSS_PIXELS_PER_INCH;

}


// A4 dimensions in CSS pixels

export const A4_PAGE_PX = Object.freeze({

    width: mmToPx(A4_PAGE.width),

    height: mmToPx(A4_PAGE.height)

});


// Calculate available content height

export function getContentHeight(
    topMargin,
    bottomMargin
) {

    return A4_PAGE.height - topMargin - bottomMargin;

}


// Calculate available content width

export function getContentWidth(
    leftMargin,
    rightMargin
) {

    return A4_PAGE.width - leftMargin - rightMargin;

}