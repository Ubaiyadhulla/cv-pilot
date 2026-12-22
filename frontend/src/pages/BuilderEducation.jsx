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

import useResumeStore from "../store/resumeStore";

import {
    educationFormSchema
} from "../validations/resumeSchema";


// Create an empty education entry

const createEmptyEducation = () => ({

    institution: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
    currentlyStudying: false,
    grade: ""

});


function BuilderEducation() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Zustand state and actions

    const education = useResumeStore(
        (state) => state.education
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
        trigger,
        formState: { errors }
    } = useForm({

        resolver: zodResolver(educationFormSchema),

        defaultValues: {
            education: education
        },

        mode: "onBlur",

        reValidateMode: "onChange"

    });


    // Dynamic education fields

    const {
        fields,
        append,
        remove
    } = useFieldArray({

        control,

        name: "education"

    });


    // Observe education form values

    const watchedEducation = useWatch({

        control,

        name: "education"

    });


    // Add education

    const handleAddEducation = () => {

        const newEducation = createEmptyEducation();

        const entryId = addEntry(
            "education",
            newEducation
        );

        append({
            ...newEducation,
            entryId
        });

    };


    // Delete education

    const handleRemoveEducation = (index, entryId) => {

        remove(index);

        removeEntry("education", entryId);

    };


    // Register inputs and update live preview

    const registerField = (index, entryId, fieldName) => {

        return register(
            `education.${index}.${fieldName}`,
            {
                onChange: (event) => {

                    updateEntry(
                        "education",
                        entryId,
                        {
                            [fieldName]: event.target.value
                        }
                    );

                    if (
                        fieldName === "startDate" &&
                        watchedEducation?.[index]?.endDate
                    ) {

                        void trigger(
                            `education.${index}.endDate`
                        );

                    }

                }
            }
        );

    };


    // Handle currently studying checkbox

    const handleCurrentlyStudying = (
        index,
        entryId,
        checked
    ) => {

        updateEntry("education", entryId, {

            currentlyStudying: checked

        });

        void trigger(
            `education.${index}.endDate`
        );

    };


    // Successful form submission

    const onSubmit = (data) => {

        data.education.forEach((item, index) => {

            updateEntry(
                "education",
                fields[index].entryId,
                item
            );

        });

        navigate({
            pathname: "/builder/skills",
            search
        });

    };


    // Previous page

    const handleBack = () => {

        navigate({
            pathname: "/builder/experience",
            search
        });

    };


    return (

        <div className="bg-surface rounded-card p-5 md:p-8">

            {/* Heading */}

            <div className="mb-8">

                <h1 className="font-heading text-3xl font-bold">

                    Education

                </h1>

                <p className="font-body text-muted mt-2">

                    Add your academic qualifications,
                    starting with your most recent education.

                </p>

            </div>


            {/* Education form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
            >

                {/* Dynamic education cards */}

                {fields.map((field, index) => {

                    const fieldErrors =
                        errors.education?.[index];

                    const currentlyStudying =
                        watchedEducation?.[index]?.currentlyStudying;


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

                                    Education {index + 1}

                                </h2>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleRemoveEducation(
                                            index,
                                            field.entryId
                                        )
                                    }
                                    aria-label={`Delete education ${index + 1}`}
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


                            {/* Institution name */}

                            <Input
                                label="Institution Name"
                                placeholder="Crescent University"
                                required
                                error={fieldErrors?.institution?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "institution"
                                )}
                            />


                            {/* Degree */}

                            <Input
                                label="Degree or Qualification"
                                placeholder="Bachelor of Technology"
                                required
                                error={fieldErrors?.degree?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "degree"
                                )}
                            />


                            {/* Field of study */}

                            <Input
                                label="Field of Study"
                                placeholder="Computer Science and Engineering"
                                error={fieldErrors?.fieldOfStudy?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "fieldOfStudy"
                                )}
                            />


                            {/* Education dates */}

                            <div className="
                                grid grid-cols-1
                                xl:grid-cols-2
                                gap-5
                            ">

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
                                    label={
                                        currentlyStudying
                                            ? "Expected Graduation"
                                            : "Graduation Date"
                                    }
                                    type="month"
                                    required={!currentlyStudying}
                                    error={fieldErrors?.endDate?.message}
                                    {...registerField(
                                        index,
                                        field.entryId,
                                        "endDate"
                                    )}
                                />

                            </div>


                            {/* Currently studying checkbox */}

                            <label className="
                                flex items-center gap-3
                                cursor-pointer
                                font-body text-sm
                            ">

                                <input
                                    type="checkbox"
                                    className="w-4 h-4 accent-primary"
                                    {...register(
                                        `education.${index}.currentlyStudying`,
                                        {
                                            onChange: (event) =>
                                                handleCurrentlyStudying(
                                                    index,
                                                    field.entryId,
                                                    event.target.checked
                                                )
                                        }
                                    )}
                                />

                                I am currently studying here

                            </label>


                            {/* Grade */}

                            <Input
                                label="Grade / CGPA"
                                placeholder="8.5 CGPA or 85%"
                                error={fieldErrors?.grade?.message}
                                {...registerField(
                                    index,
                                    field.entryId,
                                    "grade"
                                )}
                            />

                        </div>

                    );

                })}


                {/* Add education button */}

                <button
                    type="button"
                    onClick={handleAddEducation}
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

                    Add Education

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

export default BuilderEducation;