import type { ProjectInfo } from "../../types/ProjectInfo";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectCard.module.css";

export default function ProjectGrid({ projects }: { projects: ProjectInfo[] }) {
    return (
        <ul className={styles.grid}>
            {projects.map((p) => (
                <ProjectCard key={p.pathName} project={p} />
            ))}
        </ul>
    );
}
