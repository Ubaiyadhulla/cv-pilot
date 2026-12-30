import {

    formatMonth,
    getBulletPoints,
    getSafeUrl

} from "../../utils/resumeUtils";

import "./ModernTemplate.css";


// Reusable heading

function SectionHeading({ children }) {

    return (

        <h2 className="modern-section-heading">

            {children}

        </h2>

    );

}


// Reusable bullet list

function BulletList({ description }) {

    const points = getBulletPoints(description);

    if (points.length === 0) return null;

    return (

        <ul className="modern-bullet-list">

            {points.map((point, index) => (

                <li key={index}>

                    {point}

                </li>

            ))}

        </ul>

    );

}


// Modern resume template

function ModernTemplate({ resume }) {

    const {

        personalDetails,
        summary,
        experience,
        education,
        skills,
        projects,
        certifications = []

    } = resume;


    // Personal information

    const {

        fullName,
        jobTitle,
        email,
        phone,
        location,
        linkedin,
        portfolio

    } = personalDetails;


    // Validate links

    const linkedinUrl = getSafeUrl(linkedin);

    const portfolioUrl = getSafeUrl(portfolio);


    return (

        <article className="modern-resume">

            {/* =========================
                HEADER
            ========================== */}

            <header className="modern-header">

                <h1 className="modern-name">

                    {fullName || "Your Name"}

                </h1>

                {jobTitle && (

                    <p className="modern-job-title">

                        {jobTitle}

                    </p>

                )}

            </header>


            {/* =========================
                TWO COLUMN LAYOUT
            ========================== */}

            <div className="modern-layout">


                {/* =========================
                    LEFT SIDEBAR
                ========================== */}

                <aside className="modern-sidebar">


                    {/* Contact information */}

                    {(email || phone || location ||
                        linkedinUrl || portfolioUrl) && (

                        <section className="modern-section">

                            <SectionHeading>

                                Contact

                            </SectionHeading>


                            <div className="modern-contact-list">

                                {email && (

                                    <div className="modern-contact-item">

                                        <strong>Email</strong>

                                        <p>{email}</p>

                                    </div>

                                )}


                                {phone && (

                                    <div className="modern-contact-item">

                                        <strong>Phone</strong>

                                        <p>{phone}</p>

                                    </div>

                                )}


                                {location && (

                                    <div className="modern-contact-item">

                                        <strong>Location</strong>

                                        <p>{location}</p>

                                    </div>

                                )}


                                {linkedinUrl && (

                                    <div className="modern-contact-item">

                                        <strong>LinkedIn</strong>

                                        <a
                                            href={linkedinUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >

                                            {linkedinUrl.replace(
                                                /^https?:\/\//,
                                                ""
                                            )}

                                        </a>

                                    </div>

                                )}


                                {portfolioUrl && (

                                    <div className="modern-contact-item">

                                        <strong>Portfolio</strong>

                                        <a
                                            href={portfolioUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >

                                            {portfolioUrl.replace(
                                                /^https?:\/\//,
                                                ""
                                            )}

                                        </a>

                                    </div>

                                )}

                            </div>

                        </section>

                    )}


                    {/* Skills */}

                    {skills.length > 0 && (

                        <section className="modern-section">

                            <SectionHeading>

                                Skills

                            </SectionHeading>

                            <ul className="modern-skills" data-resume-skills="true">

                                {skills.map((skill) => (

                                    <li key={skill}>

                                        {skill}

                                    </li>

                                ))}

                            </ul>

                        </section>

                    )}


                    {/* Education */}

                    {education.length > 0 && (

                        <section className="modern-section">

                            <SectionHeading>

                                Education

                            </SectionHeading>


                            {education.map((item) => (

                                <div
                                    key={item.entryId}
                                    className="modern-education"
                                >

                                    <h3 className="modern-entry-title">

                                        {item.degree}

                                    </h3>


                                    {item.fieldOfStudy && (

                                        <p>

                                            {item.fieldOfStudy}

                                        </p>

                                    )}


                                    {item.institution && (

                                        <p className="modern-institution">

                                            {item.institution}

                                        </p>

                                    )}


                                    <p className="modern-date">

                                        {[
                                            formatMonth(item.startDate),

                                            item.currentlyStudying

                                                ? item.endDate

                                                    ? `Expected ${formatMonth(item.endDate)}`

                                                    : "Present"

                                                : formatMonth(item.endDate)

                                        ]
                                            .filter(Boolean)
                                            .join(" – ")}

                                    </p>


                                    {item.grade && (

                                        <p className="modern-grade">

                                            {item.grade}

                                        </p>

                                    )}

                                </div>

                            ))}

                        </section>

                    )}


                    {/* Certifications */}

                    {certifications.length > 0 && (

                        <section className="modern-section">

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
                                        className="modern-education"
                                    >

                                        <h3 className="modern-entry-title">

                                            {item.name}

                                        </h3>

                                        <p>{item.issuer}</p>

                                        <p className="modern-date">

                                            {formatMonth(item.issueDate)}

                                        </p>

                                        {credentialUrl && (

                                            <a
                                                href={credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >

                                                View Credential

                                            </a>

                                        )}

                                    </div>

                                );

                            })}

                        </section>

                    )}

                </aside>


                {/* =========================
                    RIGHT MAIN CONTENT
                ========================== */}

                <div className="modern-main">


                    {/* Professional summary */}

                    {summary.trim() && (

                        <section className="modern-section">

                            <SectionHeading>

                                Professional Summary

                            </SectionHeading>

                            <p className="modern-summary">

                                {summary}

                            </p>

                        </section>

                    )}


                    {/* Work experience */}

                    {experience.length > 0 && (

                        <section className="modern-section">

                            <SectionHeading>

                                Work Experience

                            </SectionHeading>


                            {experience.map((item) => (

                                <div
                                    key={item.entryId}
                                    className="modern-entry"
                                >

                                    {/* Job title */}

                                    <h3 className="modern-entry-title">

                                        {item.jobTitle}

                                    </h3>


                                    {/* Company */}

                                    <p className="modern-company">

                                        {[
                                            item.company,
                                            item.location
                                        ]
                                            .filter(Boolean)
                                            .join(" | ")}

                                    </p>


                                    {/* Employment dates */}

                                    <p className="modern-date">

                                        {[
                                            formatMonth(item.startDate),

                                            item.currentlyWorking

                                                ? "Present"

                                                : formatMonth(item.endDate)

                                        ]
                                            .filter(Boolean)
                                            .join(" – ")}

                                    </p>


                                    {/* Description */}

                                    <BulletList
                                        description={item.description}
                                    />

                                </div>

                            ))}

                        </section>

                    )}


                    {/* Projects */}

                    {projects.length > 0 && (

                        <section className="modern-section">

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
                                        className="modern-entry"
                                    >

                                        {/* Project name */}

                                        <h3 className="modern-entry-title">

                                            {item.projectName}

                                        </h3>


                                        {/* Technologies */}

                                        {item.technologies && (

                                            <p className="modern-technologies">

                                                {item.technologies}

                                            </p>

                                        )}


                                        {/* Project description */}

                                        <BulletList
                                            description={item.description}
                                        />


                                        {/* Project links */}

                                        {(githubUrl || liveUrl) && (

                                            <div className="modern-project-links">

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

                                        )}

                                    </div>

                                );

                            })}

                        </section>

                    )}

                </div>

            </div>

        </article>

    );

}


export default ModernTemplate;