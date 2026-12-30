import ProjectGrid from "../components/c_projectCard/ProjectGrid";
import { useLanguage } from "../context/ApplicationContext";
import { projects } from "../data/projects";
import styles from "./Lists.module.css";

export default function ProjectList() {
    const { t } = useLanguage();

    return (
        <>
            <h1 className={styles.header}>{t("projectsTitle")}</h1>
            <ProjectGrid projects={projects} />
        </>
    );
}
