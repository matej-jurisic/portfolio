import styles from "./Button.module.css";

interface ButtonProps {
    children?: React.ReactNode;
    variant?: "primary" | "secondary";
    onClick?: () => void;
    /** Renders a link instead of a button */
    href?: string;
}

export default function Button({
    children,
    variant = "primary",
    onClick,
    href,
}: ButtonProps) {
    const className = `${styles.button} ${styles[variant]}`;

    return href ? (
        <a className={className} href={href}>
            {children}
        </a>
    ) : (
        <button type="button" className={className} onClick={onClick}>
            {children}
        </button>
    );
}
