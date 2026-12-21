import { forwardRef, useId } from "react";

const Textarea = forwardRef(function Textarea(
    {
        label,
        error,
        required = false,
        rows = 5,
        className = "",
        id,
        ...props
    },
    ref
) {

    const generatedId = useId();

    const textareaId = id || generatedId;

    const errorId = `${textareaId}-error`;

    return (
        <div className="flex flex-col gap-2 w-full">

            {/* Textarea label */}

            {label && (
                <label
                    htmlFor={textareaId}
                    className="font-body text-sm font-medium text-ink"
                >
                    {label}

                    {required && (
                        <span
                            className="text-error ml-1"
                            aria-hidden="true"
                        >
                            *
                        </span>
                    )}

                </label>
            )}

            {/* Textarea field */}

            <textarea
                {...props}
                ref={ref}
                id={textareaId}
                rows={rows}
                required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={`
                    w-full
                    px-4 py-3
                    bg-surface
                    border
                    rounded-input
                    font-body
                    text-base
                    text-ink
                    placeholder:text-muted
                    outline-none
                    resize-y
                    leading-relaxed
                    transition-colors
                    duration-200
                    disabled:opacity-50
                    disabled:cursor-not-allowed

                    ${
                        error
                            ? "border-error focus:ring-2 focus:ring-error/20"
                            : "border-line focus:border-primary focus:ring-2 focus:ring-primary/20"
                    }

                    ${className}
                `}
            />

            {/* Validation error */}

            {error && (
                <p
                    id={errorId}
                    role="alert"
                    className="text-sm text-error font-body"
                >
                    {error}
                </p>
            )}

        </div>
    );

});

export default Textarea;