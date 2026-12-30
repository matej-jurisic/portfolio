import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiCheck, FiCopy } from "react-icons/fi";
import { Link } from "react-router-dom";
import Currently from "../components/c_currently/Currently";
import ProjectGrid from "../components/c_projectCard/ProjectGrid";
import { useLanguage } from "../context/ApplicationContext";
import { contact } from "../data/contact";
import { projects } from "../data/projects";
import Button from "../ui/ui_button/Button";
import styles from "./Frontpage.module.css";

const selected = projects.filter((p) => p.selected);

export default function Frontpage() {
    const { t } = useLanguage();
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 1800);
        return () => clearTimeout(timer);
    }, [copied]);

    const copyEmail = async () => {
        await navigator.clipboard.writeText(contact.email);
        setCopied(true);
    };

    return (
        <>
            <section className={styles.hero}>
                <h1>{t("headerText")}</h1>
                <p className={styles.intro}>{t("intro")}</p>
                <p className={styles.about}>{t("introProjects")}</p>
                <div className={styles.actions}>
                    <Button onClick={copyEmail}>
                        {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
                        <span aria-live="polite">
                            {copied ? t("copied") : contact.email}
                        </span>
                    </Button>
                    <Button variant="secondary" href={contact.github}>
                        <FaGithub aria-hidden /> GitHub
                    </Button>
                    <Button variant="secondary" href={contact.linkedin}>
                        <FaLinkedin aria-hidden /> LinkedIn
                    </Button>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>{t("projectsTitle")}</h2>
                    <Link to="/projects" viewTransition>
                        {t("allProjects")} <FiArrowRight aria-hidden />
                    </Link>
                </div>
                <ProjectGrid projects={selected} />
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>{t("currently")}</h2>
                    <Link to="/experience" viewTransition>
                        {t("allExperience")} <FiArrowRight aria-hidden />
                    </Link>
                </div>
                <Currently />
            </section>
        </>
    );
}
