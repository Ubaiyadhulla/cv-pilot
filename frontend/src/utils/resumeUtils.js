// Format month and year
// Example: 2026-01 → Jan 2026

export function formatMonth(value) {

    if (!value) return "";

    const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);

    if (!match) return "";

    const [, year, month] = match;

    const date = new Date(2000, Number(month) - 1, 1);

    const monthName = date.toLocaleDateString("en-US", {
        month: "short"
    });

    return `${monthName} ${year}`;

}


// Numeric month and year
// Example: 2026-01 → 01/2026

export function formatNumericMonth(value) {

    if (!value) return "";

    const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);

    if (!match) return "";

    const [, year, month] = match;

    return `${month}/${year}`;

}


// Extract year
// Example: 2026-01 → 2026

export function formatYear(value) {

    if (!value) return "";

    return value.split("-")[0];

}


// Format employment dates

export function formatExperienceDate(item) {

    const start = formatNumericMonth(item.startDate);

    const end = item.currentlyWorking
        ? "Current"
        : formatNumericMonth(item.endDate);

    return [start, end]
        .filter(Boolean)
        .join(" to ");

}


// Format education dates

export function formatEducationDate(item) {

    const graduationYear = formatYear(item.endDate);

    if (item.currentlyStudying) {

        return graduationYear
            ? `Expected ${graduationYear}`
            : "Present";

    }

    return graduationYear;

}


// Convert multiline text into bullet points

export function getBulletPoints(description) {

    if (!description) return [];

    return description
        .split(/\r?\n/)
        .map((line) =>
            line.replace(/^\s*[-*•]\s*/, "").trim()
        )
        .filter(Boolean);

}


// Validate HTTP and HTTPS links

export function getSafeUrl(value) {

    if (!value) return null;

    try {

        const url = new URL(value);

        if (
            url.protocol === "https:" ||
            url.protocol === "http:"
        ) {

            return url.href;

        }

        return null;

    } catch {

        return null;

    }

}


// Split full name for different font weights

export function splitFullName(fullName) {

    const name = fullName?.trim();

    if (!name) {

        return {
            firstName: "",
            lastName: ""
        };

    }

    const parts = name.split(/\s+/);

    if (parts.length === 1) {

        return {
            firstName: parts[0],
            lastName: ""
        };

    }

    return {

        firstName: parts.slice(0, -1).join(" "),

        lastName: parts[parts.length - 1]

    };

}


// Format contact information

export function getContactDetails(personalDetails) {

    const {
        email,
        phone,
        location
    } = personalDetails;

    return [
        location,
        phone,
        email
    ]
        .filter(Boolean)
        .join(" | ");

}