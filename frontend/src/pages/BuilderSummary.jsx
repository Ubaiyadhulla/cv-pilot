import {
    useForm,
    useWatch
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    useNavigate,
    useLocation
} from "react-router";

import {
    FiArrowLeft,
    FiArrowRight,
    FiInfo
} from "react-icons/fi";

import Textarea from "../components/ui/Textarea";

import useResumeStore from "../store/resumeStore";

import {
    summarySchema
} from "../validations/resumeSchema";


function BuilderSummary() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Zustand state

    const summary = useResumeStore(
        (state) => state.summary
    );

    const setSummary = useResumeStore(
        (state) => state.setSummary
    );


    // React Hook Form

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm({

        resolver: zodResolver(summarySchema),

        defaultValues: {
            summary: summary
        },

        mode: "onChange"

    });


    // Observe summary changes

    const watchedSummary = useWatch({

        control,

        name: "summary",

        defaultValue: summary

    });


    // Character count

    const characterCount = watchedSummary.length;


    // Word count

    const wordCount = watchedSummary.trim()

        ? watchedSummary.trim().split(/\s+/).length

        : 0;


    // Successful submission

    const onSubmit = (data) => {

        setSummary(data.summary);

        navigate({

            pathname: "/builder/download",

            search

        });

    };


    // Previous form

    const handleBack = () => {

        navigate({

            pathname: "/builder/skills",

            search

        });

    };


    return (

        <div className="bg-surface rounded-card p-5 md:p-8">

            {/* Heading */}

            <div className="mb-8">

                <h1 className="
                    font-heading
                    text-3xl
                    font-bold
                    text-ink
                ">

                    Professional Summary

                </h1>

                <p className="
                    font-body
                    text-muted
                    mt-2
                ">

                    Introduce yourself and highlight what
                    makes you a great candidate.

                </p>

            </div>


            {/* Summary form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
            >

                {/* Summary textarea */}

                <div>

                    <Textarea
                        label="Professional Summary"
                        placeholder="Write a short introduction about your skills, experience and career goals..."
                        rows={10}
                        maxLength={1500}
                        error={errors.summary?.message}
                        {...register("summary", {

                            onChange: (event) => {

                                setSummary(event.target.value);

                            }

                        })}
                    />


                    {/* Word and character counter */}

                    <div className="
                        flex items-center justify-between
                        mt-2
                        text-xs
                        text-muted
                    ">

                        <span>

                            {wordCount}
                            {wordCount === 1 ? " word" : " words"}

                        </span>


                        <span
                            className={
                                characterCount >= 1500
                                    ? "text-error"
                                    : "text-muted"
                            }
                        >

                            {characterCount} / 1500

                        </span>

                    </div>

                </div>


                {/* Writing tips */}

                <div className="
                    bg-canvas
                    rounded-card
                    p-5
                    space-y-3
                ">

                    <div className="
                        flex items-center gap-2
                        text-primary
                    ">

                        <FiInfo size={18} />

                        <h2 className="font-body font-semibold">

                            Writing tips

                        </h2>

                    </div>


                    <ul className="
                        list-disc
                        pl-5
                        space-y-2
                        text-sm
                        text-muted
                        leading-relaxed
                    ">

                        <li>
                            Mention your professional background.
                        </li>

                        <li>
                            Highlight your strongest relevant skills.
                        </li>

                        <li>
                            Include specific achievements or projects.
                        </li>

                        <li>
                            Keep your summary concise and relevant.
                        </li>

                    </ul>

                </div>


                {/* AI integration - Session 13 */}


                <hr className="border-line" />


                {/* Navigation */}

                <div className="
                    flex items-center justify-between
                    flex-wrap gap-3
                ">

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

                        Review Resume

                        <FiArrowRight size={18} />

                    </button>

                </div>

            </form>

        </div>

    );

}

export default BuilderSummary;