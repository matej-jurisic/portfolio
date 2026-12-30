import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/ApplicationContext";
import { posts } from "../../data/posts";
import styles from "./Navigation.module.css";
import ProjectsMenu from "./ProjectsMenu";

const pages = [
    { name: "projectsTitle", link: "/projects" },
    { name: "experienceTitle", link: "/experience" },
    // The blog link shows up once there is something to read.
    ...(posts.length > 0 ? [{ name: "postsTitle", link: "/blog" }] : []),
];

export default function Navigation() {
    const { t } = useLanguage();

    return (
        <nav className={styles.navigation}>
            {pages.map((p) => {
                const link = (
                    <NavLink
                        key={p.link}
                        to={p.link}
                        viewTransition
                        className={styles.navigationLink}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && <span className={styles.active} />}
                                {t(p.name)}
                            </>
                        )}
                    </NavLink>
                );
                return p.link === "/projects" ? (
                    <ProjectsMenu key={p.link}>{link}</ProjectsMenu>
                ) : (
                    link
                );
            })}
        </nav>
    );
}
