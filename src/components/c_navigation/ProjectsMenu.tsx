import {
    useEffect,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/ApplicationContext";
import { projects } from "../../data/projects";
import styles from "./ProjectsMenu.module.css";

/** Opens a list of projects while its child link is hovered or tabbed to */
export default function ProjectsMenu({ children }: { children: ReactNode }) {
    const { t } = useLanguage();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <div
            className={styles.wrapper}
            // Touch has no hover: a tap just follows the link
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
            onPointerLeave={() => setOpen(false)}
            onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
            onBlur={(e) =>
                !e.currentTarget.contains(e.relatedTarget) && setOpen(false)
            }
            onClick={() => setOpen(false)}
        >
            {children}
            <div className={styles.menu} data-open={open || undefined}>
                <ul className={styles.list}>
                    {projects.map((p) => (
                        <li key={p.pathName}>
                            <NavLink
                                to={`/projects/${p.pathName}`}
                                viewTransition
                                className={styles.item}
                                style={{ "--accent": p.color } as CSSProperties}
                            >
                                {t(p.name)}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
