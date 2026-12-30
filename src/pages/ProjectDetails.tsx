import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Link, Navigate, useParams } from "react-router-dom";
import { setAmbient } from "../components/c_ambient/ambientColor";
import Markdown from "../components/c_markdownFile/Markdown";
import { useMarkdown } from "../components/c_markdownFile/useMarkdown";
import Visual from "../components/c_visuals/Visual";
import { useLanguage } from "../context/ApplicationContext";
import { projects } from "../data/projects";
import type { ProjectInfo } from "../types/ProjectInfo";
import Button from "../ui/ui_button/Button";
import styles from "./ProjectDetails.module.css";
import { splitProject } from "./projectMarkdown";

const BASE_TITLE = "Matej Jurisic";

export default function ProjectDetails() {
    const { projectName } = useParams();
    const project = projects.find((p) => p.pathName === projectName);

    if (!project) return <Navigate to="/projects" replace />;
    return <Project key={project.pathName} project={project} />;
}

function Project({ project }: { project: ProjectInfo }) {
    const { language, t } = useLanguage();
    const { pathName, name, color } = project;
    const { source, failed } = useMarkdown(
        `/content/projects/${pathName}/${pathName}.${language}.md`
    );
    const content = source ? splitProject(source) : null;
    const next = projects[(projects.indexOf(project) + 1) % projects.length];

    const title = t(name);
    useEffect(() => {
        document.title = `${title} | ${BASE_TITLE}`;
        return () => {
            document.title = BASE_TITLE;
        };
    }, [title]);

    useEffect(() => {
        setAmbient(color);
        return () => setAmbient(null);
    }, [color]);

    return (
        <article
            className={styles.page}
            style={{ "--accent": color } as CSSProperties}
        >
            <header className={styles.header}>
                <div>
                    <h1>{title}</h1>
                    <p className={styles.description}>
                        {t(project.description)}
                    </p>
                </div>
                <div className={styles.actions}>
                    {project.live && (
                        <Button href={project.live}>
                            {new URL(project.live).host}
                            <FiArrowUpRight aria-hidden />
                        </Button>
                    )}
                    {content?.repo && (
                        <Button variant="secondary" href={content.repo}>
                            <FaGithub aria-hidden /> GitHub
                        </Button>
                    )}
                </div>
            </header>

            <div className={styles.visual}>
                <Visual name={project.visual} />
            </div>

            <div className={styles.columns}>
                <aside className={styles.aside}>
                    <p>{t(project.context)}</p>
                    <ul className={styles.tech}>
                        {project.tech.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                    {content && <Contents source={content.body} />}
                </aside>
                <div className={styles.body}>
                    {failed && <p>{t("markdownNotFound")}</p>}
                    {content && <Markdown source={content.body} />}
                </div>
            </div>

            <Link
                className={styles.next}
                to={`/projects/${next.pathName}`}
                viewTransition
            >
                <span>{t("nextProject")}</span>
                <strong>
                    {t(next.name)} <FiArrowRight aria-hidden />
                </strong>
            </Link>
        </article>
    );
}

/** Links to the headings of the rendered body, marking the one being read */
function Contents({ source }: { source: string }) {
    const { t } = useLanguage();
    const ref = useRef<HTMLElement>(null);
    const [headings, setHeadings] = useState<HTMLElement[]>([]);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const found = [
            ...ref.current!
                .closest("article")!
                .querySelectorAll<HTMLElement>(".markdown-content h2"),
        ];
        setHeadings(found);

        const update = () => {
            const line = window.innerHeight * 0.35;
            const passed = found.filter(
                (h) => h.getBoundingClientRect().top < line
            );
            setActive(Math.max(0, passed.length - 1));
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, [source]);

    return (
        <nav ref={ref} className={styles.contents} aria-label={t("onThisPage")}>
            {headings.map((heading, i) => (
                <button
                    key={i}
                    type="button"
                    aria-current={i === active || undefined}
                    onClick={() => heading.scrollIntoView({
                            behavior: matchMedia(
                                "(prefers-reduced-motion: reduce)"
                            ).matches
                                ? "auto"
                                : "smooth",
                        })}
                >
                    {heading.textContent}
                </button>
            ))}
        </nav>
    );
}
