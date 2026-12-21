import { NavLink, useLocation } from "react-router";

import {
    FiUser,
    FiBriefcase,
    FiBookOpen,
    FiCode,
    FiFileText,
    FiDownload
} from "react-icons/fi";

const steps = [
    {
        name: "Contact Information",
        path: "/builder/contact",
        icon: FiUser
    },
    {
        name: "Experience",
        path: "/builder/experience",
        icon: FiBriefcase
    },
    {
        name: "Education",
        path: "/builder/education",
        icon: FiBookOpen
    },
    {
        name: "Skills & Projects",
        path: "/builder/skills",
        icon: FiCode
    },
    {
        name: "Summary",
        path: "/builder/summary",
        icon: FiFileText
    },
    {
        name: "Download",
        path: "/builder/download",
        icon: FiDownload
    }
];

function BuilderSidebar() {

    const { search } = useLocation();

    return (
        <aside className="bg-dark text-white rounded-lg p-5">

            <h2 className="font-heading text-xl font-semibold mb-8">
                Resume sections
            </h2>

            <nav className="flex flex-col gap-3">

                {steps.map((step) => {

                    const Icon = step.icon;

                    return (
                        <NavLink
                            key={step.path}
                            to={{
                                pathname: step.path,
                                search: search
                            }}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3
                                rounded-lg transition-colors
                                ${isActive
                                    ? "bg-primary text-white"
                                    : "text-white/70 hover:bg-white/10"
                                }`
                            }
                        >
                            <Icon size={20} />

                            <span className="text-sm">
                                {step.name}
                            </span>

                        </NavLink>
                    )
                })}

            </nav>

        </aside>
    )
}

export default BuilderSidebar