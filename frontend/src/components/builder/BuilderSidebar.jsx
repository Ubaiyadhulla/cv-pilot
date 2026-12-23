import {
    NavLink,
    useLocation
} from "react-router";

import {
    FiUser,
    FiBriefcase,
    FiBookOpen,
    FiCode,
    FiFileText,
    FiDownload,
    FiCheckCircle,
    FiAlertCircle,
    FiMinusCircle
} from "react-icons/fi";

import useResumeStore from "../../store/resumeStore";

import getResumeStatus from "../../utils/getResumeStatus";


// Sidebar navigation steps

const steps = [

    {
        label: "Contact Information",
        path: "/builder/contact",
        icon: FiUser
    },

    {
        label: "Experience",
        path: "/builder/experience",
        icon: FiBriefcase
    },

    {
        label: "Education",
        path: "/builder/education",
        icon: FiBookOpen
    },

    {
        label: "Skills & Projects",
        path: "/builder/skills",
        icon: FiCode
    },

    {
        label: "Summary",
        path: "/builder/summary",
        icon: FiFileText
    },

    {
        label: "Download",
        path: "/builder/download",
        icon: FiDownload
    }

];


// Status indicator component

function StatusIcon({ status, isActive }) {

    if (status === "completed") {

        return (

            <FiCheckCircle
                size={17}
                className={
                    isActive
                        ? "text-white"
                        : "text-green-400"
                }
                aria-hidden="true"
            />

        );

    }


    if (status === "incomplete") {

        return (

            <FiAlertCircle
                size={17}
                className={
                    isActive
                        ? "text-white"
                        : "text-red-400"
                }
                aria-hidden="true"
            />

        );

    }


    if (status === "optional") {

        return (

            <FiMinusCircle
                size={17}
                className={
                    isActive
                        ? "text-white/80"
                        : "text-white/40"
                }
                aria-hidden="true"
            />

        );

    }


    return null;

}


function BuilderSidebar() {

    // Get current URL

    const { search } = useLocation();


    // Get Zustand store

    const resume = useResumeStore();


    // Calculate completion status

    const {
        sections,
        isReady
    } = getResumeStatus(resume);


    // Get status of individual sections

    const getSectionStatus = (path) => {

        if (path === "/builder/download") {

            return isReady
                ? "completed"
                : null;

        }

        const section = sections.find(

            (item) => item.path === path

        );

        return section?.status;

    };


    return (

        <aside className="
            bg-dark
            text-white
            rounded-card
            p-4
            lg:p-5
            min-w-0
            md:h-full
        ">

            {/* Sidebar heading */}

            <h2 className="
                font-heading
                text-xl
                font-semibold
                mb-6
            ">

                Resume sections

            </h2>


            {/* Navigation */}

            <nav
                aria-label="Resume sections"
                className="
                    flex flex-row
                    lg:flex-col
                    gap-2
                    overflow-x-auto
                    lg:overflow-visible
                    pb-2 lg:pb-0
                "
            >

                {steps.map((step) => {

                    const Icon = step.icon;

                    const status = getSectionStatus(
                        step.path
                    );


                    return (

                        <NavLink
                            key={step.path}

                            to={{
                                pathname: step.path,
                                search
                            }}

                            end

                            className={({ isActive }) => `

                                flex items-center
                                justify-between
                                gap-3

                                px-4 py-3.5

                                rounded-button

                                font-body
                                text-sm

                                shrink-0
                                lg:w-full

                                transition-colors
                                duration-200

                                focus-visible:outline-2
                                focus-visible:outline-white

                                ${
                                    isActive

                                        ? "bg-primary text-white"

                                        : "text-white/75 hover:bg-white/10 hover:text-white"
                                }

                            `}
                        >

                            {({ isActive }) => (

                                <>

                                    {/* Navigation icon and label */}

                                    <div className="
                                        flex items-center gap-3
                                    ">

                                        <Icon
                                            size={19}
                                            className="shrink-0"
                                            aria-hidden="true"
                                        />

                                        <span className="whitespace-nowrap lg:whitespace-normal">

                                            {step.label}

                                        </span>

                                    </div>


                                    {/* Status indicator */}

                                    <div className="shrink-0">

                                        <StatusIcon
                                            status={status}
                                            isActive={isActive}
                                        />

                                        {status && (

                                            <span className="sr-only">

                                                {step.path === "/builder/download"
                                                    ? "Ready for review"
                                                    : status}

                                            </span>

                                        )}

                                    </div>

                                </>

                            )}

                        </NavLink>

                    );

                })}

            </nav>

        </aside>

    );

}


export default BuilderSidebar;