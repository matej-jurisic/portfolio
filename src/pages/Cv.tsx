import { useEffect } from "react";
import MarkdownFile from "../components/c_markdownFile/MarkdownFile";
import { useLanguage } from "../context/ApplicationContext";
import Button from "../ui/ui_button/Button";
import styles from "./Cv.module.css";

const BASE_TITLE = "Matej Jurisic";

// Hidden page: reachable only by direct link (/cv), not listed in navigation.
export default function Cv() {
    const { language, t } = useLanguage();

    useEffect(() => {
        document.title = `CV | ${BASE_TITLE}`;

        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = "noindex, nofollow";
        document.head.appendChild(robots);

        return () => {
            document.title = BASE_TITLE;
            robots.remove();
        };
    }, []);

    return (
        <div className={styles.cv}>
            <div className={`${styles.actions} no-print`}>
                <Button variant="secondary" onClick={() => window.print()}>
                    {t("saveAsPdf")}
                </Button>
            </div>
            <MarkdownFile filePath={`/content/cv/cv.${language}.md`} />
        </div>
    );
}
