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

import useResumeFieldArray from "../hooks/useResumeFieldArray";

import {
    projectsFormSchema
} from "../validations/resumeSchema";


// Create an empty project

const createEmptyProject = () => ({

    projectName: "",
    technologies: "",
    description: "",
    githubUrl: "",
    liveUrl: ""

});


function BuilderProjects() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Reusable custom hook

    const {

        fields,
        errors,
        watchedEntries,

        registerField,

        handleAdd,
        handleRemove,
        handleSubmit,

        saveEntries

    } = useResumeFieldArray({

        section: "projects",

        schema: projectsFormSchema,

        createEmptyEntry: createEmptyProject

    });


    // Submit projects

    const onSubmit = (data) => {

        saveEntries(data);

        navigate({
            pathname: "/builder/skills",
            search
        });

    };


    // Previous form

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

                    Projects

                </h1>

                <p className="font-body text-muted mt-2">

                    Showcase your projects, technical skills
                    and practical experience.

                </p>

            </div>


            {/* Projects form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
            >

                {fields.map((field, index) => {

                    const fieldErrors =
                        errors.projects?.[index];

                    const descriptionLength =
                        watchedEntries?.[index]?.description?.length ?? 0;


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

                                <h2 className="font-heading text-xl font-semibold">

                                    Project {index + 1}

                                </h2>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleRemove(
                                            index,
                                            field.entryId
                                        )
                                    }
                                    aria-label={`Delete project ${index + 1}`}
                                    className="
                                        text-error
                                        hover:bg-red-50
                                        p-2
                                        rounded-button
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
                                    text-xs
                                    text-muted
                                    text-right
                                    mt-2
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


                            {/* Live URL */}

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
                    onClick={handleAdd}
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

                        {fields.length === 0 ? "Skip" : "Next"}

                        <FiArrowRight size={18} />

                    </button>

                </div>

            </form>

        </div>

    );

}

export default BuilderProjects;