import { useId } from "react";

function Input({
    label,
    type = "text",
    error,
    id,
    className = "",
    ...props
}) {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
        <div className="flex flex-col gap-2">

            <label
                htmlFor={inputId}
                className="font-body text-sm font-medium"
            >
                {label}
            </label>

            <input
                {...props}
                id={inputId}
                type={type}
                aria-invalid={Boolean(error)}
                aria-describedby={
                    error ? `${inputId}-error` : undefined
                }
                className={`
                    w-full px-4 py-3
                    font-body bg-white
                    border rounded-input
                    focus:outline-2
                    focus:outline-primary
                    disabled:bg-gray-100
                    disabled:cursor-not-allowed
                    ${error ? "border-red-500" : "border-line"}
                    ${className}
                `}
            />

            {error && (
                <p
                    id={`${inputId}-error`}
                    className="text-red-500 text-sm"
                >
                    {error}
                </p>
            )}

        </div>
    )
}

export default Input