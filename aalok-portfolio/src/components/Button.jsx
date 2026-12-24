
import { Link } from "react-router-dom";

function Button({
    children,
    href,
    to,
    variant = "primary",
    className = "",
    onClick,
}) {
    const baseStyles =
        "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-all duration-300";

    const variants = {
        primary:
            "bg-accent text-background hover:bg-accent-hover",
        secondary:
            "border border-border text-foreground hover:border-accent hover:text-accent",
        text:
            "text-accent hover:text-accent-hover",
    };

    const buttonClass = `${baseStyles} ${variants[variant]} ${className}`;

    if (to) {
        return (
            <Link
                to={to}
                onClick={onClick}
                className={buttonClass}
            >
                {children}
            </Link>
        );
    }

    if (href) {
        return (
            <a
                href={href}
                onClick={onClick}
                className={buttonClass}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type="button"
            onClick={onClick}
            className={buttonClass}
        >
            {children}
        </button>
    );
}

export default Button;
