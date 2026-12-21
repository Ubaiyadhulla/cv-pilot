import { forwardRef, useId } from "react";

const Input = forwardRef(function Input(
    {
        label,
        type = "text",
        error,
        required = false,
        className = "",
        id,
        ...props
    },
    ref
) {

    const generatedId = useId();

    const inputId = id || generatedId;

    const errorId = `${inputId}-error`;

    return (
        <div className="flex flex-col gap-2 w-full">

            {/* Input label */}

            {label && (
                <label
                    htmlFor={inputId}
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

            {/* Input field */}

            <input
                {...props}
                ref={ref}
                id={inputId}
                type={type}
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

export default Input;