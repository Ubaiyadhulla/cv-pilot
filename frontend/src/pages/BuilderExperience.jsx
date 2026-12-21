import {
    useForm,
    useFieldArray,
    useWatch
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate, useLocation } from "react-router";

import {
    FiPlus,
    FiTrash2,
    FiArrowLeft,
    FiArrowRight
} from "react-icons/fi";

import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";

import useResumeStore from "../store/resumeStore";

import {
    experienceFormSchema
} from "../validations/resumeSchema";


// Create an empty experience

const createEmptyExperience = () => ({

    company: "",
    jobTitle: "",
    location: "",
    startDate: "",
    endDate: "",
    currentlyWorking: false,
    description: ""

});


function BuilderExperience() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Zustand state and actions

    const experience = useResumeStore(
        (state) => state.experience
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


    // React Hook Form

    const {
        register,
        control,
        handleSubmit,
        setValue,
        clearErrors,
        formState: { errors }
    } = useForm({

        resolver: zodResolver(experienceFormSchema),

        defaultValues: {
            experience: experience
        },

        mode: "onBlur",

        reValidateMode: "onChange"

    });


    // Dynamic form fields

    const { fields, append, remove } = useFieldArray({

        control,

        name: "experience"

    });


    // Observe form values

    const watchedExperience = useWatch({

        control,

        name: "experience"

    });


    // Add experience

    const handleAddExperience = () => {

        const newExperience = createEmptyExperience();

        const entryId = addEntry(
            "experience",
            newExperience
        );

        append({
            ...newExperience,
            entryId
        });

    };


    // Delete experience

    const handleRemoveExperience = (index, entryId) => {

        remove(index);

        removeEntry("experience", entryId);

    };


    // Register inputs and update live preview

    const registerField = (index, entryId, fieldName) => {

        return register(
            `experience.${index}.${fieldName}`,
            {
                onChange: (event) => {

                    updateEntry(
                        "experience",
                        entryId,
                        {
                            [fieldName]: event.target.value
                        }
                    );

                }
            }
        );

    };


    // Handle currently working checkbox

    const handleCurrentlyWorking = (
        index,
        entryId,
        checked
    ) => {

        if (checked) {

            setValue(
                `experience.${index}.endDate`,
                ""
            );

            clearErrors(
                `experience.${index}.endDate`
            );

        }

        updateEntry("experience", entryId, {

            currentlyWorking: checked,

            ...(checked ? { endDate: "" } : {})

        });

    };


    // Successful submission

    const onSubmit = (data) => {

        data.experience.forEach((item) => {

            updateEntry(
                "experience",
                item.entryId,
                item
            );

        });

        navigate({
            pathname: "/builder/education",
            search
        });

    };


    // Previous page

    const handleBack = () => {

        navigate({
            pathname: "/builder/contact",
            search
        });

    };


    return (

        <div className="bg-surface rounded-card p-5 md:p-8">

            {/* Heading */}

            <div className="mb-8">

                <h1 className="font-heading text-3xl font-bold">
                    Work Experience
                </h1>

                <p className="font-body text-muted mt-2">
                    Add your internships and professional experience.
                    You can skip this section if you are a fresher.
                </p>

            </div>


            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
            >

                {/* Dynamic experience cards */}

                {fields.map((field, index) => {

                    const fieldErrors =
                        errors.experience?.[index];

                    const currentlyWorking =
                        watchedExperience?.[index]?.currentlyWorking;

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

                            {/* Card heading */}

                            <div className="flex items-center justify-between">

                                <h2 className="font-heading text-xl font-semibold">
                                    Experience {index + 1}
                                </h2>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleRemoveExperience(
                                            index,
                                            field.entryId
                                        )
                                    }
                                    aria-label={`Delete experience ${index + 1}`}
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


                            {/* Company */}

                            <Input
                                label="Company Name"
                                placeholder="Enter company name"
                                required
                                error={fieldErrors?.company?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "company"
                                )}
                            />


                            {/* Job title */}

                            <Input
                                label="Job Title"
                                placeholder="Frontend Developer"
                                required
                                error={fieldErrors?.jobTitle?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "jobTitle"
                                )}
                            />


                            {/* Location */}

                            <Input
                                label="Location"
                                placeholder="Chennai, India"
                                error={fieldErrors?.location?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "location"
                                )}
                            />


                            {/* Employment dates */}

                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

                                <Input
                                    label="Start Date"
                                    type="month"
                                    required
                                    error={fieldErrors?.startDate?.message}
                                    {...registerField(
                                        index,
                                        field.entryId,
                                        "startDate"
                                    )}
                                />

                                <Input
                                    label="End Date"
                                    type="month"
                                    disabled={currentlyWorking}
                                    required={!currentlyWorking}
                                    error={fieldErrors?.endDate?.message}
                                    {...registerField(
                                        index,
                                        field.entryId,
                                        "endDate"
                                    )}
                                />

                            </div>


                            {/* Currently working */}

                            <label className="
                                flex items-center gap-3
                                cursor-pointer font-body text-sm
                            ">

                                <input
                                    type="checkbox"
                                    className="w-4 h-4 accent-primary"
                                    {...register(
                                        `experience.${index}.currentlyWorking`,
                                        {
                                            onChange: (event) =>
                                                handleCurrentlyWorking(
                                                    index,
                                                    field.entryId,
                                                    event.target.checked
                                                )
                                        }
                                    )}
                                />

                                I currently work here

                            </label>


                            {/* Description */}

                            <Textarea
                                label="Description"
                                placeholder="Describe your responsibilities and achievements..."
                                rows={5}
                                error={fieldErrors?.description?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "description"
                                )}
                            />

                        </div>

                    );

                })}


                {/* Add experience button */}

                <button
                    type="button"
                    onClick={handleAddExperience}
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

                    Add Experience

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

export default BuilderExperience;