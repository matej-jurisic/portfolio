import { useLanguage } from "../../context/ApplicationContext";
import ThemeButton from "../c_themeButton/ThemeButton";
import styles from "./Controls.module.css";

export default function Controls() {
    const { language, setLanguage, t } = useLanguage();
    const other = language === "en" ? "hr" : "en";

    return (
        <div className={styles.controls}>
            <button
                type="button"
                lang={other}
                aria-label={t("switchLanguage")}
                onClick={() => setLanguage(other)}
            >
                {other.toUpperCase()}
            </button>
            <ThemeButton />
        </div>
    );
}
