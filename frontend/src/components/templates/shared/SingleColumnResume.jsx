import {
    formatMonth,
    getSafeUrl
} from "../../../utils/resumeUtils";

import ResumeBulletList from "./ResumeBulletList";

import ResumeSectionHeading from "./ResumeSectionHeading";


function SingleColumnResume({ resume, prefix }) {

    // Resume information

    const {
        personalDetails,
        summary,
        experience,
        skills,
        projects,
        education,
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


    // Validate professional links

    const linkedinUrl = getSafeUrl(linkedin);

    const portfolioUrl = getSafeUrl(portfolio);


    // Remove empty contact details

    const contactDetails = [
        email,
        phone,
        location
    ].filter(Boolean);


    return (

        <article className={`${prefix}-resume`}>

            {/* ==========================
                PERSONAL INFORMATION
            ========================== */}

            <header className={`${prefix}-header`}>

                <h1 className={`${prefix}-name`}>

                    {fullName || "Your Name"}

                </h1>


                {jobTitle && (

                    <p className={`${prefix}-job-title`}>

                        {jobTitle}

                    </p>

                )}


                {contactDetails.length > 0 && (

                    <p className={`${prefix}-contact`}>

                        {contactDetails.join(" | ")}

                    </p>

                )}


                {/* Professional links */}

                {(linkedinUrl || portfolioUrl) && (

                    <div className={`${prefix}-links`}>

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


            {/* ==========================
                PROFESSIONAL SUMMARY
            ========================== */}

            {summary?.trim() && (

                <section className={`${prefix}-section`}>

                    <ResumeSectionHeading
                        className={`${prefix}-section-heading`}
                    >
                        Professional Summary
                    </ResumeSectionHeading>


                    <p className={`${prefix}-summary`}>

                        {summary}

                    </p>

                </section>

            )}


            {/* ==========================
                WORK EXPERIENCE
            ========================== */}

            {experience.length > 0 && (

                <section className={`${prefix}-section`}>

                    <ResumeSectionHeading
                        className={`${prefix}-section-heading`}
                    >
                        Work Experience
                    </ResumeSectionHeading>


                    {experience.map((item) => (

                        <div
                            key={item.entryId}
                            className={`${prefix}-entry`}
                        >

                            {/* Job title and employment dates */}

                            <div className={`${prefix}-entry-header`}>

                                <h3 className={`${prefix}-entry-title`}>

                                    {item.jobTitle}

                                </h3>


                                <p className={`${prefix}-date`}>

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


                            {/* Company and location */}

                            <div className={`${prefix}-entry-header`}>

                                <p className={`${prefix}-company`}>

                                    {item.company}

                                </p>


                                {item.location && (

                                    <p className={`${prefix}-location`}>

                                        {item.location}

                                    </p>

                                )}

                            </div>


                            {/* Experience description */}

                            <ResumeBulletList
                                description={item.description}
                                className={`${prefix}-bullet-list`}
                            />

                        </div>

                    ))}

                </section>

            )}


            {/* ==========================
                TECHNICAL SKILLS
            ========================== */}

            {skills.length > 0 && (

                <section className={`${prefix}-section`}>

                    <ResumeSectionHeading
                        className={`${prefix}-section-heading`}
                    >
                        Technical Skills
                    </ResumeSectionHeading>


                    <p className={`${prefix}-skills`}>

                        {skills.join(", ")}

                    </p>

                </section>

            )}


            {/* ==========================
                PROJECTS
            ========================== */}

            {projects.length > 0 && (

                <section className={`${prefix}-section`}>

                    <ResumeSectionHeading
                        className={`${prefix}-section-heading`}
                    >
                        Projects
                    </ResumeSectionHeading>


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
                                className={`${prefix}-entry`}
                            >

                                <div className={`${prefix}-entry-header`}>

                                    {/* Project name */}

                                    <h3 className={`${prefix}-entry-title`}>

                                        {item.projectName}

                                    </h3>


                                    {/* Project links */}

                                    {(githubUrl || liveUrl) && (

                                        <div
                                            className={`${prefix}-project-links`}
                                        >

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


                                {/* Technologies used */}

                                {item.technologies && (

                                    <p
                                        className={`${prefix}-technologies`}
                                    >

                                        {item.technologies}

                                    </p>

                                )}


                                {/* Project description */}

                                <ResumeBulletList
                                    description={item.description}
                                    className={`${prefix}-bullet-list`}
                                />

                            </div>

                        );

                    })}

                </section>

            )}


            {/* ==========================
                EDUCATION
            ========================== */}

            {education.length > 0 && (

                <section className={`${prefix}-section`}>

                    <ResumeSectionHeading
                        className={`${prefix}-section-heading`}
                    >
                        Education
                    </ResumeSectionHeading>


                    {education.map((item) => (

                        <div
                            key={item.entryId}
                            className={`${prefix}-entry`}
                        >

                            <div className={`${prefix}-entry-header`}>

                                {/* Degree and field of study */}

                                <h3 className={`${prefix}-entry-title`}>

                                    {[
                                        item.degree,
                                        item.fieldOfStudy
                                    ].filter(Boolean).join(" – ")}

                                </h3>


                                {/* Education dates */}

                                <p className={`${prefix}-date`}>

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


                            {/* Institution */}

                            <p className={`${prefix}-institution`}>

                                {item.institution}

                            </p>


                            {/* Grade */}

                            {item.grade && (

                                <p className={`${prefix}-grade`}>

                                    {item.grade}

                                </p>

                            )}

                        </div>

                    ))}

                </section>

            )}


            {/* ==========================
                CERTIFICATIONS
            ========================== */}

            {certifications.length > 0 && (

                <section className={`${prefix}-section`}>

                    <ResumeSectionHeading
                        className={`${prefix}-section-heading`}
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
                                className={`${prefix}-entry`}
                            >

                                <div className={`${prefix}-entry-header`}>

                                    {/* Certification name */}

                                    <h3 className={`${prefix}-entry-title`}>

                                        {item.name}

                                    </h3>


                                    {/* Certification date */}

                                    {item.issueDate && (

                                        <p className={`${prefix}-date`}>

                                            {formatMonth(item.issueDate)}

                                        </p>

                                    )}

                                </div>


                                {/* Issuing organization */}

                                <p className={`${prefix}-issuer`}>

                                    {item.issuer}

                                </p>


                                {/* Credential verification link */}

                                {credentialUrl && (

                                    <a
                                        href={credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${prefix}-credential`}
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

export default SingleColumnResume;