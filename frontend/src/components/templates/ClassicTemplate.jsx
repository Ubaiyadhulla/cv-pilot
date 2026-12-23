import {

    formatMonth,
    formatExperienceDate,
    formatEducationDate,
    getBulletPoints,
    getSafeUrl,
    splitFullName,
    getContactDetails

} from "../../utils/resumeUtils";

import "./ClassicTemplate.css";


// Reusable section heading

function SectionHeading({ children }) {

    return (

        <h2 className="classic-section-heading">

            {children}

        </h2>

    );

}


// Reusable bullet list

function BulletList({ description }) {

    const points = getBulletPoints(description);

    if (points.length === 0) return null;

    return (

        <ul className="classic-bullet-list">

            {points.map((point, index) => (

                <li key={index}>

                    {point}

                </li>

            ))}

        </ul>

    );

}


// Main classic template

function ClassicTemplate({ resume }) {

    const {

        personalDetails,
        summary,
        skills,
        experience,
        education,
        projects,
        certifications = []

    } = resume;


    // Personal information

    const {

        fullName,
        jobTitle,
        linkedin,
        portfolio

    } = personalDetails;


    // Format full name

    const {

        firstName,
        lastName

    } = splitFullName(fullName);


    // Format contact information

    const contactDetails = getContactDetails(
        personalDetails
    );


    // Validate professional links

    const linkedinUrl = getSafeUrl(linkedin);

    const portfolioUrl = getSafeUrl(portfolio);


    return (

        <article className="classic-resume">

            {/* =========================
                RESUME HEADER
            ========================== */}

            <header className="classic-header">

                <h1 className="classic-name">

                    {firstName || "Your Name"}

                    {lastName && (

                        <strong> {lastName}</strong>

                    )}

                </h1>


                {/* Professional title */}

                {jobTitle && (

                    <p className="classic-job-title">

                        {jobTitle}

                    </p>

                )}


                {/* Contact details */}

                {contactDetails && (

                    <p className="classic-contact">

                        {contactDetails}

                    </p>

                )}


                {/* Professional links */}

                {(linkedinUrl || portfolioUrl) && (

                    <div className="classic-links">

                        {linkedinUrl && (

                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {linkedinUrl}

                            </a>

                        )}

                        {portfolioUrl && (

                            <a
                                href={portfolioUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {portfolioUrl}

                            </a>

                        )}

                    </div>

                )}

            </header>


            {/* =========================
                PROFESSIONAL SUMMARY
            ========================== */}

            {summary.trim() && (

                <section className="classic-section">

                    <SectionHeading>

                        Professional Summary

                    </SectionHeading>

                    <p className="classic-summary">

                        {summary}

                    </p>

                </section>

            )}


            {/* =========================
                CORE QUALIFICATIONS
            ========================== */}

            {skills.length > 0 && (

                <section className="classic-section">

                    <SectionHeading>

                        Core Qualifications

                    </SectionHeading>

                    <ul className="classic-skills">

                        {skills.map((skill) => (

                            <li key={skill}>

                                {skill}

                            </li>

                        ))}

                    </ul>

                </section>

            )}


            {/* =========================
                WORK EXPERIENCE
            ========================== */}

            {experience.length > 0 && (

                <section className="classic-section">

                    <SectionHeading>

                        Experience

                    </SectionHeading>


                    {experience.map((item) => (

                        <div
                            key={item.entryId}
                            className="classic-entry"
                        >

                            {/* Job title and date */}

                            <div className="classic-row classic-bold">

                                <h3>

                                    {item.jobTitle}

                                </h3>

                                <span>

                                    {formatExperienceDate(item)}

                                </span>

                            </div>


                            {/* Company and location */}

                            <div className="classic-row classic-bold">

                                <p>

                                    {item.company}

                                </p>

                                <span>

                                    {item.location}

                                </span>

                            </div>


                            {/* Responsibilities */}

                            <BulletList
                                description={item.description}
                            />

                        </div>

                    ))}

                </section>

            )}


            {/* =========================
                EDUCATION
            ========================== */}

            {education.length > 0 && (

                <section className="classic-section">

                    <SectionHeading>

                        Education

                    </SectionHeading>


                    {education.map((item) => (

                        <div
                            key={item.entryId}
                            className="classic-entry"
                        >

                            {/* Degree and graduation year */}

                            <div className="classic-row classic-bold">

                                <h3>

                                    {[
                                        item.degree,
                                        item.fieldOfStudy
                                    ]
                                        .filter(Boolean)
                                        .join(": ")}

                                </h3>

                                <span>

                                    {formatEducationDate(item)}

                                </span>

                            </div>


                            {/* Institution and grade */}

                            <div className="classic-row">

                                <p>

                                    {item.institution}

                                </p>

                                {item.grade && (

                                    <span>

                                        {item.grade}

                                    </span>

                                )}

                            </div>

                        </div>

                    ))}

                </section>

            )}


            {/* =========================
                PROJECTS
            ========================== */}

            {projects.length > 0 && (

                <section className="classic-section">

                    <SectionHeading>

                        Projects

                    </SectionHeading>


                    {projects.map((item) => {

                        const githubUrl = getSafeUrl(
                            item.githubUrl
                        );

                        const liveUrl = getSafeUrl(
                            item.liveUrl
                        );


                        return (

                            <div
                                key={item.entryId}
                                className="classic-entry"
                            >

                                {/* Project name and links */}

                                <div className="classic-row">

                                    <h3 className="classic-bold">

                                        {item.projectName}

                                    </h3>


                                    <div className="classic-project-links">

                                        {githubUrl && (

                                            <a
                                                href={githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >

                                                GitHub

                                            </a>

                                        )}

                                        {liveUrl && (

                                            <a
                                                href={liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >

                                                Live Demo

                                            </a>

                                        )}

                                    </div>

                                </div>


                                {/* Technologies */}

                                {item.technologies && (

                                    <p className="classic-technologies">

                                        {item.technologies}

                                    </p>

                                )}


                                {/* Description */}

                                <BulletList
                                    description={item.description}
                                />

                            </div>

                        );

                    })}

                </section>

            )}


            {/* =========================
                CERTIFICATIONS
            ========================== */}

            {certifications.length > 0 && (

                <section className="classic-section">

                    <SectionHeading>

                        Certifications

                    </SectionHeading>


                    {certifications.map((item) => {

                        const credentialUrl = getSafeUrl(
                            item.credentialUrl
                        );

                        return (

                            <div
                                key={item.entryId}
                                className="classic-entry"
                            >

                                <p>

                                    {[
                                        item.name,
                                        item.issuer,
                                        formatMonth(item.issueDate)
                                    ]
                                        .filter(Boolean)
                                        .join(", ")}

                                    {credentialUrl && (

                                        <a
                                            href={credentialUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >

                                            {" "}View Credential

                                        </a>

                                    )}

                                </p>

                            </div>

                        );

                    })}

                </section>

            )}

        </article>

    );

}


export default ClassicTemplate;