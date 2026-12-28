import {
    formatMonth,
    getSafeUrl
} from "../../utils/resumeUtils";

import ResumeBulletList from "./shared/ResumeBulletList";

import ResumeSectionHeading from "./shared/ResumeSectionHeading";

import "./ProfessionalTemplate.css";


function ProfessionalTemplate({ resume }) {

    const {
        personalDetails,
        summary,
        experience,
        skills,
        projects,
        education,
        certifications = []
    } = resume;


    const {
        fullName,
        jobTitle,
        email,
        phone,
        location,
        linkedin,
        portfolio
    } = personalDetails;


    const linkedinUrl = getSafeUrl(linkedin);

    const portfolioUrl = getSafeUrl(portfolio);


    const contactDetails = [
        email,
        phone,
        location
    ].filter(Boolean);


    return (

        <article className="professional-resume">

            {/* Personal information */}

            <header className="professional-header">

                <h1 className="professional-name">

                    {fullName || "Your Name"}

                </h1>

                {jobTitle && (

                    <p className="professional-job-title">

                        {jobTitle}

                    </p>

                )}


                {contactDetails.length > 0 && (

                    <p className="professional-contact">

                        {contactDetails.join(" | ")}

                    </p>

                )}


                {(linkedinUrl || portfolioUrl) && (

                    <div className="professional-links">

                        {linkedinUrl && (

                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {linkedin}

                            </a>

                        )}

                        {portfolioUrl && (

                            <a
                                href={portfolioUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {portfolio}

                            </a>

                        )}

                    </div>

                )}

            </header>


            {/* Professional summary */}

            {summary?.trim() && (

                <section className="professional-section">

                    <ResumeSectionHeading
                        className="professional-section-heading"
                    >
                        Professional Summary
                    </ResumeSectionHeading>

                    <p className="professional-summary">

                        {summary}

                    </p>

                </section>

            )}


            {/* Work experience */}

            {experience.length > 0 && (

                <section className="professional-section">

                    <ResumeSectionHeading
                        className="professional-section-heading"
                    >
                        Work Experience
                    </ResumeSectionHeading>


                    {experience.map((item) => (

                        <div
                            key={item.entryId}
                            className="professional-entry"
                        >

                            <div className="professional-entry-header">

                                <h3 className="professional-entry-title">

                                    {item.jobTitle}

                                </h3>

                                <p className="professional-date">

                                    {[
                                        item.startDate
                                            ? formatMonth(item.startDate)
                                            : "",

                                        item.currentlyWorking
                                            ? "Present"
                                            : item.endDate
                                                ? formatMonth(item.endDate)
                                                : ""

                                    ].filter(Boolean).join(" – ")}

                                </p>

                            </div>


                            <div className="professional-entry-header">

                                <p className="professional-company">

                                    {item.company}

                                </p>

                                {item.location && (

                                    <p className="professional-location">

                                        {item.location}

                                    </p>

                                )}

                            </div>


                            <ResumeBulletList
                                description={item.description}
                                className="professional-bullet-list"
                            />

                        </div>

                    ))}

                </section>

            )}


            {/* Technical skills */}

            {skills.length > 0 && (

                <section className="professional-section">

                    <ResumeSectionHeading
                        className="professional-section-heading"
                    >
                        Technical Skills
                    </ResumeSectionHeading>

                    <p className="professional-skills">

                        {skills.join(", ")}

                    </p>

                </section>

            )}


            {/* Projects */}

            {projects.length > 0 && (

                <section className="professional-section">

                    <ResumeSectionHeading
                        className="professional-section-heading"
                    >
                        Projects
                    </ResumeSectionHeading>


                    {projects.map((item) => {

                        const githubUrl = getSafeUrl(item.githubUrl);

                        const liveUrl = getSafeUrl(item.liveUrl);


                        return (

                            <div
                                key={item.entryId}
                                className="professional-entry"
                            >

                                <div className="professional-entry-header">

                                    <h3 className="professional-entry-title">

                                        {item.projectName}

                                    </h3>


                                    {(githubUrl || liveUrl) && (

                                        <div className="professional-project-links">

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


                                {item.technologies && (

                                    <p className="professional-technologies">

                                        {item.technologies}

                                    </p>

                                )}


                                <ResumeBulletList
                                    description={item.description}
                                    className="professional-bullet-list"
                                />

                            </div>

                        );

                    })}

                </section>

            )}


            {/* Education */}

            {education.length > 0 && (

                <section className="professional-section">

                    <ResumeSectionHeading
                        className="professional-section-heading"
                    >
                        Education
                    </ResumeSectionHeading>


                    {education.map((item) => (

                        <div
                            key={item.entryId}
                            className="professional-entry"
                        >

                            <div className="professional-entry-header">

                                <h3 className="professional-entry-title">

                                    {[
                                        item.degree,
                                        item.fieldOfStudy
                                    ].filter(Boolean).join(" – ")}

                                </h3>


                                <p className="professional-date">

                                    {[
                                        item.startDate
                                            ? formatMonth(item.startDate)
                                            : "",

                                        item.currentlyStudying
                                            ? item.endDate
                                                ? `Expected ${formatMonth(item.endDate)}`
                                                : "Present"
                                            : item.endDate
                                                ? formatMonth(item.endDate)
                                                : ""

                                    ].filter(Boolean).join(" – ")}

                                </p>

                            </div>


                            <p className="professional-institution">

                                {item.institution}

                            </p>


                            {item.grade && (

                                <p className="professional-grade">

                                    {item.grade}

                                </p>

                            )}

                        </div>

                    ))}

                </section>

            )}


            {/* Certifications */}

            {certifications.length > 0 && (

                <section className="professional-section">

                    <ResumeSectionHeading
                        className="professional-section-heading"
                    >
                        Certifications
                    </ResumeSectionHeading>


                    {certifications.map((item) => {

                        const credentialUrl = getSafeUrl(
                            item.credentialUrl
                        );


                        return (

                            <div
                                key={item.entryId}
                                className="professional-entry"
                            >

                                <div className="professional-entry-header">

                                    <h3 className="professional-entry-title">

                                        {item.name}

                                    </h3>


                                    {item.issueDate && (

                                        <p className="professional-date">

                                            {formatMonth(item.issueDate)}

                                        </p>

                                    )}

                                </div>


                                <p className="professional-issuer">

                                    {item.issuer}

                                </p>


                                {credentialUrl && (

                                    <a
                                        href={credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="professional-credential"
                                    >
                                        View Credential
                                    </a>

                                )}

                            </div>

                        );

                    })}

                </section>

            )}

        </article>

    );

}

export default ProfessionalTemplate;