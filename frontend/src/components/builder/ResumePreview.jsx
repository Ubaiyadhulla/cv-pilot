import useResumeStore from "../../store/resumeStore";


// Format month and year

function formatMonth(value) {

    if (!value) return "";

    const [year, month] = value.split("-");

    const date = new Date(
        Number(year),
        Number(month) - 1
    );

    return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric"
    });

}
function getProjectUrl(value) {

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


function ResumePreview() {

    // Zustand selectors

    const personalDetails = useResumeStore(
        (state) => state.personalDetails
    );

    const summary = useResumeStore(
        (state) => state.summary
    );

    const experience = useResumeStore(
        (state) => state.experience
    );

    const education = useResumeStore(
        (state) => state.education
    );
    const skills = useResumeStore(
    (state) => state.skills
    );

    const projects = useResumeStore(
    (state) => state.projects
    );
    


    // Destructure personal details

    const {
        fullName,
        jobTitle,
        email,
        phone,
        location,
        linkedin,
        portfolio
    } = personalDetails;


    return (

        <div className="bg-gray-200 rounded-card p-4 md:p-6">

            {/* Resume paper */}

            <div className="
                bg-white
                aspect-[210/297]
                w-full
                p-6
                shadow-md
                text-gray-900
                break-words
            ">

                {/* =========================
                    RESUME HEADING
                ========================== */}

                <div className="text-center">

                    <h1 className="text-xl font-bold">

                        {fullName || "Your Name"}

                    </h1>

                    <p className="text-sm mt-1 text-gray-600">

                        {jobTitle || "Professional Title"}

                    </p>

                </div>


                {/* =========================
                    CONTACT INFORMATION
                ========================== */}

                <div className="
                    flex flex-wrap
                    justify-center
                    gap-x-3 gap-y-1
                    mt-3
                    text-xs
                    text-gray-600
                ">

                    {email && (
                        <span className="break-all">
                            {email}
                        </span>
                    )}

                    {phone && (
                        <span>
                            {phone}
                        </span>
                    )}

                    {location && (
                        <span>
                            {location}
                        </span>
                    )}

                </div>


                {/* =========================
                    PROFESSIONAL LINKS
                ========================== */}

                <div className="
                    flex flex-col
                    items-center
                    gap-1
                    mt-2
                    text-xs
                    text-gray-600
                ">

                    {linkedin && (
                        <p className="break-all">
                            {linkedin}
                        </p>
                    )}

                    {portfolio && (
                        <p className="break-all">
                            {portfolio}
                        </p>
                    )}

                </div>


                <hr className="my-4 border-gray-400" />


                {/* =========================
                    PROFESSIONAL SUMMARY
                ========================== */}

                {summary && (

                    <section>

                        <h2 className="
                            text-sm font-bold uppercase
                            border-b border-gray-400
                            pb-1 mb-3
                        ">

                            Professional Summary

                        </h2>

                        <p className="
                            text-xs
                            leading-relaxed
                            whitespace-pre-wrap
                        ">

                            {summary}

                        </p>

                    </section>

                )}


                {/* =========================
                    WORK EXPERIENCE
                ========================== */}

                {experience.length > 0 && (

                    <section className="mt-5">

                        <h2 className="
                            text-sm font-bold uppercase
                            border-b border-gray-400
                            pb-1 mb-3
                        ">

                            Work Experience

                        </h2>


                        <div className="space-y-4">

                            {experience.map((item) => (

                                <div
                                    key={item.entryId}
                                    className="break-words"
                                >

                                    {/* Job title and dates */}

                                    <div className="
                                        flex flex-wrap
                                        justify-between
                                        gap-1
                                    ">

                                        <h3 className="text-xs font-bold">

                                            {item.jobTitle}

                                        </h3>

                                        <p className="text-xs text-gray-600">

                                            {[
                                                formatMonth(item.startDate),

                                                item.currentlyWorking
                                                    ? "Present"
                                                    : formatMonth(item.endDate)

                                            ].filter(Boolean).join(" – ")}

                                        </p>

                                    </div>


                                    {/* Company and location */}

                                    <p className="
                                        text-xs
                                        text-gray-700
                                        mt-1
                                    ">

                                        {[
                                            item.company,
                                            item.location
                                        ]
                                            .filter(Boolean)
                                            .join(" | ")}

                                    </p>


                                    {/* Experience description */}

                                    {item.description && (

                                        <p className="
                                            text-xs
                                            leading-relaxed
                                            whitespace-pre-wrap
                                            mt-2
                                        ">

                                            {item.description}

                                        </p>

                                    )}

                                </div>

                            ))}

                        </div>

                    </section>

                )}


                {/* =========================
                    EDUCATION
                ========================== */}

                {education.length > 0 && (

                    <section className="mt-5">

                        <h2 className="
                            text-sm font-bold uppercase
                            border-b border-gray-400
                            pb-1 mb-3
                        ">

                            Education

                        </h2>


                        <div className="space-y-4">

                            {education.map((item) => (

                                <div
                                    key={item.entryId}
                                    className="break-words"
                                >

                                    {/* Degree and field of study */}

                                    <h3 className="text-xs font-bold">

                                        {[
                                            item.degree,
                                            item.fieldOfStudy
                                        ]
                                            .filter(Boolean)
                                            .join(" - ")}

                                    </h3>


                                    {/* Institution name */}

                                    {item.institution && (

                                        <p className="
                                            text-xs
                                            text-gray-700
                                            mt-1
                                        ">

                                            {item.institution}

                                        </p>

                                    )}


                                    {/* Education dates */}

                                    <p className="
                                        text-xs
                                        text-gray-600
                                        mt-1
                                    ">

                                        {[
                                            formatMonth(item.startDate),

                                            item.currentlyStudying
                                                ? item.endDate
                                                    ? `Expected ${formatMonth(item.endDate)}`
                                                    : "Present"
                                                : formatMonth(item.endDate)

                                        ].filter(Boolean).join(" – ")}

                                    </p>


                                    {/* Grade */}

                                    {item.grade && (

                                        <p className="
                                            text-xs
                                            text-gray-600
                                            mt-1
                                        ">

                                            {item.grade}

                                        </p>

                                    )}

                                </div>

                            ))}

                        </div>

                    </section>

                )}


                {/* SKILLS - Upcoming */}
                {/* Skills */}

{skills.length > 0 && (

    <section className="mt-5">

        <h2 className="
            text-sm font-bold uppercase
            border-b border-gray-400
            pb-1 mb-3
        ">

            Skills

        </h2>

        <p className="text-xs leading-relaxed">

            {skills.join(", ")}

        </p>

    </section>

)}


                {/* PROJECTS - Upcoming */}
                {/* Projects */}

{projects.length > 0 && (

    <section className="mt-5">

        <h2 className="
            text-sm font-bold uppercase
            border-b border-gray-400
            pb-1 mb-3
        ">

            Projects

        </h2>

        <div className="space-y-4">

            {projects.map((item) => {

                const githubUrl = getProjectUrl(
                    item.githubUrl
                );

                const liveUrl = getProjectUrl(
                    item.liveUrl
                );

                return (

                    <div
                        key={item.entryId}
                        className="break-words"
                    >

                        {/* Project heading */}

                        <div className="
                            flex flex-wrap
                            items-center
                            justify-between
                            gap-2
                        ">

                            <h3 className="text-xs font-bold">

                                {item.projectName}

                            </h3>


                            <div className="flex gap-3 text-xs">

                                {githubUrl && (

                                    <a
                                        href={githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline"
                                    >

                                        GitHub

                                    </a>

                                )}

                                {liveUrl && (

                                    <a
                                        href={liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline"
                                    >

                                        Live Demo

                                    </a>

                                )}

                            </div>

                        </div>


                        {/* Technologies */}

                        {item.technologies && (

                            <p className="
                                text-xs italic
                                text-gray-600 mt-1
                            ">

                                {item.technologies}

                            </p>

                        )}


                        {/* Description */}

                        {item.description && (

                            <p className="
                                text-xs
                                leading-relaxed
                                whitespace-pre-wrap
                                mt-2
                            ">

                                {item.description}

                            </p>

                        )}

                    </div>

                );

            })}

        </div>

    </section>

)}


                {/* CERTIFICATIONS - Upcoming */}
                {/* Professional summary */}

{summary.trim() && (

    <section>

        <h2 className="
            text-sm font-bold uppercase
            border-b border-gray-400
            pb-1 mb-3
        ">

            Professional Summary

        </h2>

        <p className="
            text-xs
            leading-relaxed
            whitespace-pre-wrap
            break-words
        ">

            {summary}

        </p>

    </section>

)}


            </div>

        </div>

    );

}

export default ResumePreview;