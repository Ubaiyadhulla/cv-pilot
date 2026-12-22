import { useState } from "react";

import {
    useForm,
    useFieldArray,
    useWatch
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    useNavigate,
    useLocation
} from "react-router";

import {
    FiPlus,
    FiTrash2,
    FiArrowLeft,
    FiArrowRight
} from "react-icons/fi";

import Input from "../components/ui/Input";

import Textarea from "../components/ui/Textarea";

import SkillInput from "../components/ui/SkillInput";

import useResumeStore from "../store/resumeStore";

import {
    projectsFormSchema,
    skillsFormSchema
} from "../validations/resumeSchema";


// Empty project

const createEmptyProject = () => ({

    projectName: "",
    technologies: "",
    description: "",
    githubUrl: "",
    liveUrl: ""

});


function BuilderSkills() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Local state

    const [inputValue, setInputValue] = useState("");

    const [skillError, setSkillError] = useState("");


    // Skills store

    const skills = useResumeStore(
        (state) => state.skills
    );

    const addSkill = useResumeStore(
        (state) => state.addSkill
    );

    const removeSkill = useResumeStore(
        (state) => state.removeSkill
    );


    // Projects store

    const projects = useResumeStore(
        (state) => state.projects
    );

    const addEntry = useResumeStore(
        (state) => state.addEntry
    );

    const updateEntry = useResumeStore(
        (state) => state.updateEntry
    );

    const removeEntry = useResumeStore(
        (state) => state.removeEntry
    );


    // Project form

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm({

        resolver: zodResolver(projectsFormSchema),

        defaultValues: {
            projects
        },

        mode: "onBlur",

        reValidateMode: "onChange"

    });


    // Dynamic projects

    const { fields, append, remove } = useFieldArray({

        control,

        name: "projects"

    });


    // Watch project values

    const watchedProjects = useWatch({

        control,

        name: "projects"

    });


    // Add project

    const handleAddProject = () => {

        const newProject = createEmptyProject();

        const entryId = addEntry(
            "projects",
            newProject
        );

        append({
            ...newProject,
            entryId
        });

    };


    // Remove project

    const handleRemoveProject = (index, entryId) => {

        remove(index);

        removeEntry("projects", entryId);

    };


    // Register project inputs

    const registerField = (index, entryId, fieldName) => {

        return register(
            `projects.${index}.${fieldName}`,
            {
                onChange: (event) => {

                    updateEntry(
                        "projects",
                        entryId,
                        {
                            [fieldName]: event.target.value
                        }
                    );

                }
            }
        );

    };


    // Successful submission

    const onSubmit = (data) => {

        const pendingSkill = inputValue.trim();

        const updatedSkills = pendingSkill

            ? [...skills, pendingSkill]

            : skills;


        const result = skillsFormSchema.safeParse({

            skills: updatedSkills

        });


        if (!result.success) {

            setSkillError(
                result.error.issues[0].message
            );

            return;

        }


        // Save any skill typed before clicking Next

        if (pendingSkill) {

            addSkill(pendingSkill);

            setInputValue("");

        }


        // Save validated projects

        data.projects.forEach((item, index) => {

            updateEntry(
                "projects",
                fields[index].entryId,
                item
            );

        });


        navigate({
            pathname: "/builder/summary",
            search
        });

    };


    // Previous page

    const handleBack = () => {

        navigate({
            pathname: "/builder/education",
            search
        });

    };


    return (

        <div className="bg-surface rounded-card p-5 md:p-8">

            {/* Heading */}

            <div className="mb-8">

                <h1 className="font-heading text-3xl font-bold">

                    Skills & Projects

                </h1>

                <p className="font-body text-muted mt-2">

                    Highlight your skills and showcase
                    the projects you have built.

                </p>

            </div>


            {/* Form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-7"
                noValidate
            >

                {/* Skills section */}

                <SkillInput
                    skills={skills}
                    addSkill={(skill) => {

                        addSkill(skill);

                        setSkillError("");

                    }}
                    removeSkill={(skill) => {

                        removeSkill(skill);

                        setSkillError("");

                    }}
                    inputValue={inputValue}
                    setInputValue={(value) => {

                        setInputValue(value);

                        setSkillError("");

                    }}
                />


                {skillError && (

                    <p role="alert" className="text-error text-sm">

                        {skillError}

                    </p>

                )}


                <hr className="border-line" />


                {/* Projects heading */}

                <h2 className="font-heading text-xl font-semibold">

                    Projects

                </h2>


                {/* Dynamic project cards */}

                {fields.map((field, index) => {

                    const fieldErrors =
                        errors.projects?.[index];

                    const descriptionLength =
                        watchedProjects?.[index]?.description?.length ?? 0;


                    return (

                        <div
                            key={field.id}
                            className="
                                border border-line
                                rounded-card
                                p-5
                                space-y-5
                            "
                        >

                            {/* Project heading */}

                            <div className="flex items-center justify-between">

                                <h3 className="font-body font-semibold">

                                    Project {index + 1}

                                </h3>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleRemoveProject(
                                            index,
                                            field.entryId
                                        )
                                    }
                                    aria-label={`Delete project ${index + 1}`}
                                    className="
                                        text-error
                                        hover:bg-red-50
                                        p-2 rounded-button
                                        transition-colors
                                    "
                                >

                                    <FiTrash2 size={18} />

                                </button>

                            </div>


                            {/* Project name */}

                            <Input
                                label="Project Name"
                                placeholder="AI Resume Builder"
                                required
                                error={fieldErrors?.projectName?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "projectName"
                                )}
                            />


                            {/* Technologies */}

                            <Input
                                label="Technologies Used"
                                placeholder="React, Node.js, MongoDB"
                                error={fieldErrors?.technologies?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "technologies"
                                )}
                            />


                            {/* Project description */}

                            <div>

                                <Textarea
                                    label="Project Description"
                                    placeholder="Describe what you built and the results you achieved..."
                                    rows={5}
                                    maxLength={1500}
                                    required
                                    error={fieldErrors?.description?.message}
                                    {...registerField(
                                        index,
                                        field.entryId,
                                        "description"
                                    )}
                                />

                                <p className="
                                    text-xs text-muted
                                    text-right mt-2
                                ">

                                    {descriptionLength} / 1500

                                </p>

                            </div>


                            {/* GitHub URL */}

                            <Input
                                label="GitHub Repository"
                                type="url"
                                placeholder="https://github.com/username/project"
                                error={fieldErrors?.githubUrl?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "githubUrl"
                                )}
                            />


                            {/* Live demo URL */}

                            <Input
                                label="Live Demo"
                                type="url"
                                placeholder="https://yourproject.com"
                                error={fieldErrors?.liveUrl?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "liveUrl"
                                )}
                            />

                        </div>

                    );

                })}


                {/* Add project */}

                <button
                    type="button"
                    onClick={handleAddProject}
                    className="
                        w-full
                        flex items-center justify-center gap-2
                        border-2 border-dashed border-primary
                        text-primary
                        rounded-button
                        py-4
                        hover:bg-primary/5
                        transition-colors
                        font-medium
                    "
                >

                    <FiPlus size={20} />

                    Add Project

                </button>


                <hr className="border-line" />


                {/* Navigation */}

                <div className="flex items-center justify-between gap-3">

                    <button
                        type="button"
                        onClick={handleBack}
                        className="
                            flex items-center gap-2
                            border border-primary
                            text-primary
                            px-5 py-3
                            rounded-button
                            hover:bg-primary/5
                            transition-colors
                        "
                    >

                        <FiArrowLeft size={18} />

                        Back

                    </button>


                    <button
                        type="submit"
                        className="
                            flex items-center gap-2
                            bg-primary
                            hover:bg-primary-hover
                            text-white
                            px-6 py-3
                            rounded-button
                            transition-colors
                        "
                    >

                        Next

                        <FiArrowRight size={18} />

                    </button>

                </div>

            </form>

        </div>

    );

}

export default BuilderSkills;