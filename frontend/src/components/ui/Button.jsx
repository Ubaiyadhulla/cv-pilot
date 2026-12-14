function Button({
    children,
    variant = "primary",
    type = "button",
    className = "",
    ...props
}) {

    const baseStyles = `
        inline-flex items-center justify-center
        px-6 py-3 rounded-button
        font-body font-medium
        cursor-pointer transition-colors
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-primary
        disabled:opacity-50
        disabled:cursor-not-allowed
    `;

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90",

        outline: "border border-primary text-primary hover:bg-primary/10",

        secondary: "bg-dark text-white hover:bg-dark/90"
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button