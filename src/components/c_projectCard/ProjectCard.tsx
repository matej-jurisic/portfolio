import type { CSSProperties, PointerEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link, useViewTransitionState } from "react-router-dom";
import { useLanguage } from "../../context/ApplicationContext";
import type { ProjectInfo } from "../../types/ProjectInfo";
import { setAmbient } from "../c_ambient/ambientColor";
import Visual from "../c_visuals/Visual";
import styles from "./ProjectCard.module.css";

// Moves the highlight on the card's edge along with the pointer
function trackPointer(event: PointerEvent<HTMLElement>) {
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - box.left}px`);
    card.style.setProperty("--y", `${event.clientY - box.top}px`);
}

export default function ProjectCard({ project }: { project: ProjectInfo }) {
    const { t } = useLanguage();
    const href = `/projects/${project.pathName}`;
    const opening = useViewTransitionState(href);

    return (
        <li
            className={styles.card}
            style={
                {
                    "--span": project.span,
                    "--accent": project.color,
                } as CSSProperties
            }
            onPointerMove={trackPointer}
            onPointerEnter={() => setAmbient(project.color)}
            onPointerLeave={() => setAmbient(null)}
        >
            <Link to={href} viewTransition className={styles.link}>
                <div className={styles.text}>
                    <h3>{t(project.name)}</h3>
                    <p>{t(project.description)}</p>
                    <p className={styles.tech}>{project.tech.join(", ")}</p>
                </div>
                <FiArrowUpRight className={styles.arrow} aria-hidden />
                <div
                    className={styles.visual}
                    style={{
                        viewTransitionName: opening
                            ? "project-media"
                            : undefined,
                    }}
                >
                    <Visual name={project.visual} />
                </div>
            </Link>
        </li>
    );
}
