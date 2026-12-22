import { useState } from "react";

import {
    FiPlus,
    FiX
} from "react-icons/fi";

import {
    skillSuggestions
} from "../../data/skillSuggestions";

import {
    skillSchema,
    skillsFormSchema
} from "../../validations/resumeSchema";


function SkillInput({
    skills,
    addSkill,
    removeSkill,
    inputValue,
    setInputValue
}) {

    const [error, setError] = useState("");


    // Add a skill

    const handleAddSkill = (value) => {

        const result = skillSchema.safeParse(value);

        if (!result.success) {

            setError(result.error.issues[0].message);

            return;

        }

        const newSkill = result.data;


        // Validate complete skill list

        const listResult = skillsFormSchema.safeParse({

            skills: [...skills, newSkill]

        });


        if (!listResult.success) {

            setError(listResult.error.issues[0].message);

            return;

        }


        // Update Zustand

        addSkill(newSkill);

        setInputValue("");

        setError("");

    };


    // Handle keyboard events

    const handleKeyDown = (event) => {

        if (event.nativeEvent.isComposing) return;

        if (event.key === "Enter" || event.key === ",") {

            event.preventDefault();

            handleAddSkill(inputValue);

        }

    };


    // Filter suggested skills

    const filteredSuggestions = skillSuggestions

        .filter((suggestion) =>

            !skills.some(
                (skill) =>
                    skill.toLowerCase() ===
                    suggestion.toLowerCase()
            )

        )

        .filter((suggestion) =>

            suggestion.toLowerCase().includes(
                inputValue.trim().toLowerCase()
            )

        )

        .slice(0, 8);


    return (

        <div className="space-y-4">

            {/* Heading */}

            <div className="flex items-center justify-between">

                <h2 className="font-heading text-xl font-semibold">

                    Skills

                </h2>

                <span className="text-sm text-muted">

                    {skills.length} / 50

                </span>

            </div>


            {/* Selected skills */}

            {skills.length > 0 && (

                <div className="flex flex-wrap gap-2">

                    {skills.map((skill) => (

                        <div
                            key={skill}
                            className="
                                flex items-center gap-2
                                bg-primary/10
                                text-primary
                                px-3 py-2
                                rounded-button
                                text-sm font-medium
                                max-w-full
                            "
                        >

                            <span className="break-all">

                                {skill}

                            </span>

                            <button
                                type="button"
                                onClick={() => {

                                    removeSkill(skill);

                                    setError("");

                                }}
                                aria-label={`Remove ${skill}`}
                                className="hover:text-primary-hover"
                            >

                                <FiX size={16} />

                            </button>

                        </div>

                    ))}

                </div>

            )}


            {/* Skill input */}

            <div className="flex gap-3">

                <input
                    type="text"
                    value={inputValue}
                    placeholder="Enter a skill"
                    aria-label="Enter a skill"
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? "skill-error" : "skill-help"
                    }
                    onChange={(event) => {

                        setInputValue(event.target.value);

                        setError("");

                    }}
                    onKeyDown={handleKeyDown}
                    className={`
                        flex-1 min-w-0
                        px-4 py-3
                        border rounded-input
                        bg-surface
                        outline-none
                        focus:ring-2
                        transition-colors

                        ${
                            error
                                ? "border-error focus:ring-error/20"
                                : "border-line focus:border-primary focus:ring-primary/20"
                        }
                    `}
                />

                <button
                    type="button"
                    onClick={() => handleAddSkill(inputValue)}
                    className="
                        flex items-center gap-2
                        bg-primary
                        hover:bg-primary-hover
                        text-white
                        px-5 py-3
                        rounded-button
                        transition-colors
                    "
                >

                    <FiPlus size={18} />

                    Add

                </button>

            </div>


            {/* Error message */}

            {error && (

                <p
                    id="skill-error"
                    role="alert"
                    className="text-error text-sm"
                >

                    {error}

                </p>

            )}


            <p
                id="skill-help"
                className="text-xs text-muted"
            >

                Press Enter or comma to add a skill.

            </p>


            {/* Suggested skills */}

            {filteredSuggestions.length > 0 && skills.length < 50 && (

                <div className="space-y-3">

                    <p className="text-sm font-medium">

                        Suggested Skills

                    </p>

                    <div className="flex flex-wrap gap-2">

                        {filteredSuggestions.map((suggestion) => (

                            <button
                                key={suggestion}
                                type="button"
                                onClick={() =>
                                    handleAddSkill(suggestion)
                                }
                                className="
                                    flex items-center gap-1
                                    border border-line
                                    rounded-full
                                    px-3 py-1.5
                                    text-sm
                                    hover:border-primary
                                    hover:text-primary
                                    transition-colors
                                "
                            >

                                <FiPlus size={14} />

                                {suggestion}

                            </button>

                        ))}

                    </div>

                </div>

            )}

        </div>

    );

}

export default SkillInput;