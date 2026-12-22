import {
    useNavigate,
    useLocation
} from "react-router";

import {

    FiDownload,
    FiCheckCircle,
    FiAlertCircle,
    FiMinusCircle,
    FiEdit2,
    FiArrowLeft,
    FiFileText

} from "react-icons/fi";

import useResumeStore from "../store/resumeStore";

import getResumeStatus from "../utils/getResumeStatus";


function BuilderDownload() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Get resume information

    const resume = useResumeStore();


    // Check resume status

    const {

        selectedTemplate,
        sections,
        incompleteSections,
        isReady

    } = getResumeStatus(resume);


    // Navigate to a particular form

    const handleEdit = (path) => {

        navigate({

            pathname: path,

            search

        });

    };


    // Previous form

    const handleBack = () => {

        navigate({

            pathname: "/builder/summary",

            search

        });

    };


    // Choose another template

    const handleChangeTemplate = () => {

        navigate("/templates");

    };


    // Display status icon

    const getStatusIcon = (status) => {

        switch (status) {

            case "completed":

                return (
                    <FiCheckCircle
                        size={20}
                        className="text-success"
                        aria-hidden="true"
                    />
                );

            case "incomplete":

                return (
                    <FiAlertCircle
                        size={20}
                        className="text-error"
                        aria-hidden="true"
                    />
                );

            default:

                return (
                    <FiMinusCircle
                        size={20}
                        className="text-muted"
                        aria-hidden="true"
                    />
                );

        }

    };


    return (

        <div className="
            bg-surface
            rounded-card
            p-5 md:p-8
            space-y-7
        ">

            {/* Page heading */}

            <div>

                <h1 className="
                    font-heading
                    text-3xl
                    font-bold
                    text-ink
                ">

                    {isReady
                        ? "Your resume is ready!"
                        : "Review your resume"}

                </h1>

                <p className="
                    font-body
                    text-muted
                    mt-2
                ">

                    {isReady
                        ? "Review your details before downloading your resume."
                        : "Complete the highlighted sections before downloading."}

                </p>

            </div>


            {/* Selected template */}

            <div className="
                flex items-center justify-between
                flex-wrap gap-4
                bg-canvas
                rounded-card
                p-5
            ">

                <div className="flex items-center gap-4">

                    <div className="
                        bg-surface
                        p-3
                        rounded-button
                        text-primary
                    ">

                        <FiFileText size={25} />

                    </div>


                    <div>

                        <p className="text-sm text-muted">

                            Selected Template

                        </p>

                        <h2 className="font-semibold text-ink">

                            {selectedTemplate?.name ||
                                "No template selected"}

                        </h2>

                    </div>

                </div>


                <button
                    type="button"
                    onClick={handleChangeTemplate}
                    className="
                        text-sm
                        text-primary
                        font-medium
                        hover:underline
                    "
                >

                    Change Template

                </button>

            </div>


            {/* Resume checklist */}

            <div className="space-y-4">

                <h2 className="
                    font-heading
                    text-xl
                    font-semibold
                ">

                    Resume Checklist

                </h2>


                <div className="
                    border border-line
                    rounded-card
                    divide-y divide-line
                ">

                    {sections.map((section) => (

                        <div
                            key={section.path}
                            className="
                                flex items-center
                                justify-between
                                gap-3
                                p-4
                            "
                        >

                            {/* Status and section name */}

                            <div className="
                                flex items-center gap-3
                            ">

                                {getStatusIcon(section.status)}

                                <div>

                                    <p className="
                                        font-medium
                                        text-sm
                                    ">

                                        {section.label}

                                    </p>


                                    <p className={`
                                        text-xs mt-1

                                        ${
                                            section.status === "completed"
                                                ? "text-success"
                                                : section.status === "incomplete"
                                                    ? "text-error"
                                                    : "text-muted"
                                        }
                                    `}>

                                        {section.status === "completed"
                                            ? "Completed"
                                            : section.status === "incomplete"
                                                ? "Needs attention"
                                                : "Optional"}

                                    </p>

                                </div>

                            </div>


                            {/* Edit button */}

                            <button
                                type="button"
                                onClick={() =>
                                    handleEdit(section.path)
                                }
                                aria-label={`Edit ${section.label}`}
                                className="
                                    flex items-center gap-2
                                    text-sm
                                    text-primary
                                    hover:underline
                                "
                            >

                                <FiEdit2 size={15} />

                                Edit

                            </button>

                        </div>

                    ))}

                </div>

            </div>


            {/* Validation warning */}

            {!isReady && (

                <div
                    role="alert"
                    className="
                        bg-red-50
                        border border-red-200
                        text-error
                        rounded-card
                        p-4
                        flex items-start gap-3
                    "
                >

                    <FiAlertCircle
                        size={20}
                        className="shrink-0"
                    />

                    <div>

                        <p className="font-semibold text-sm">

                            Resume needs attention

                        </p>

                        <p className="text-sm mt-1">

                            {!selectedTemplate
                                ? "Please select a valid template."
                                : incompleteSections.length > 0
                                    ? "Please correct the highlighted sections."
                                    : "Please check your resume information."}

                        </p>

                    </div>

                </div>

            )}


            {/* Download section */}

            <div className="space-y-3">

                <button
                    type="button"
                    disabled
                    className="
                        w-full
                        flex items-center justify-center
                        gap-3
                        bg-primary
                        text-white
                        font-medium
                        py-4
                        rounded-button
                        disabled:opacity-50
                        disabled:cursor-not-allowed
                    "
                >

                    <FiDownload size={20} />

                    Download PDF

                </button>


                {/* Temporary development message */}

                <p className="
                    text-center
                    text-sm
                    text-muted
                ">

                    PDF generation is not available yet.

                </p>

            </div>


            <hr className="border-line" />


            {/* Back navigation */}

            <button
                type="button"
                onClick={handleBack}
                className="
                    flex items-center gap-2
                    text-primary
                    font-medium
                    hover:underline
                "
            >

                <FiArrowLeft size={18} />

                Back to Summary

            </button>

        </div>

    );

}

export default BuilderDownload;