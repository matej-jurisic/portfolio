import { useLanguage } from "../../context/ApplicationContext";
import { education, work } from "../../data/experience";
import styles from "./Currently.module.css";

const current = [...work, ...education].filter((e) => e.from && !e.to);

export default function Currently() {
    const { t } = useLanguage();

    return (
        <ul className={styles.list}>
            {current.map((event) => (
                <li key={event.name} className={styles.item}>
                    <p className={styles.place}>{t(event.place)}</p>
                    <h3>{t(event.name)}</h3>
                    <p className={styles.detail}>
                        {event.note && <>{t(event.note)}. </>}
                        {t("since").replace("{year}", String(event.from))}
                    </p>
                </li>
            ))}
        </ul>
    );
}
