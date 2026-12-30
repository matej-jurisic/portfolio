import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import { useLanguage } from "../../context/ApplicationContext";

const themeStorageKey = "theme";

const Theme = {
    LIGHT: "light-theme",
    DARK: "dark-theme",
} as const;

const HighlightThemes = {
    LIGHT: "atom-one-light",
    DARK: "atom-one-dark",
} as const;

export default function ThemeButton() {
    const { t } = useLanguage();
    const [theme, setTheme] = useState(
        localStorage.getItem(themeStorageKey) || Theme.DARK
    );

    const loadHighlightTheme = async (themeName: string) => {
        const existingLinks = document.querySelectorAll(
            "link[data-highlight-theme]"
        );
        existingLinks.forEach((link) => link.remove());

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = `https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/${themeName}.min.css`;
        link.setAttribute("data-highlight-theme", themeName);
        document.head.appendChild(link);
    };

    const toggleTheme = () => {
        const newTheme = theme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT;
        localStorage.setItem(themeStorageKey, newTheme);

        const apply = () => {
            document.documentElement.className = newTheme;
            flushSync(() => setTheme(newTheme));
        };
        if (document.startViewTransition) document.startViewTransition(apply);
        else apply();
    };

    useEffect(() => {
        const highlightTheme =
            theme === Theme.LIGHT
                ? HighlightThemes.LIGHT
                : HighlightThemes.DARK;
        loadHighlightTheme(highlightTheme);
    }, [theme]);

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(theme === Theme.LIGHT ? "darkMode" : "lightMode")}
        >
            {theme === Theme.LIGHT ? <FaMoon /> : <FaSun />}
        </button>
    );
}
