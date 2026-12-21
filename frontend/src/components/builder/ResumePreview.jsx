import useResumeStore from "../../store/resumeStore";

function ResumePreview() {

    const personalDetails = useResumeStore(
        (state) => state.personalDetails
    );

    const summary = useResumeStore(
        (state) => state.summary
    );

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

            <div className="
                bg-white
                aspect-[210/297]
                w-full
                p-6
                shadow-md
                text-gray-900
                break-words
            ">

                {/* Resume heading */}

                <div className="text-center">

                    <h1 className="text-xl font-bold">

                        {fullName || "Your Name"}

                    </h1>

                    <p className="text-sm mt-1 text-gray-600">

                        {jobTitle || "Professional Title"}

                    </p>

                </div>


                {/* Contact information */}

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
                        <span>{phone}</span>
                    )}

                    {location && (
                        <span>{location}</span>
                    )}

                </div>


                {/* Professional links */}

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


                {/* Professional summary */}

                {summary && (

                    <div>

                        <h2 className="text-sm font-bold uppercase">

                            Professional Summary

                        </h2>

                        <p className="
                            text-xs
                            leading-relaxed
                            mt-2
                            whitespace-pre-wrap
                        ">

                            {summary}

                        </p>

                    </div>

                )}

            </div>

        </div>

    );

}

export default ResumePreview;