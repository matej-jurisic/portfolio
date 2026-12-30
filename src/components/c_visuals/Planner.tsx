import { FiCheck, FiClock } from "react-icons/fi";
import { useLanguage } from "../../context/ApplicationContext";
import styles from "./Planner.module.css";

const TODAY = [
    { name: "planCommute", from: "08:00", to: "09:30", state: "done" },
    { name: "planWork", from: "09:30", to: "17:00", state: "now" },
    { name: "planTraining", from: "18:00", to: "19:30" },
];

/** The daily plan: today's timeline, then the next deadline */
export default function Planner() {
    const { t } = useLanguage();

    return (
        <div className={styles.planner}>
            <ul className={styles.timeline}>
                {TODAY.map(({ name, from, to, state }) => (
                    <li key={name} data-state={state}>
                        <span className={styles.time}>{from}</span>
                        <div className={styles.entry}>
                            <i className={styles.box}>
                                {state === "done" && <FiCheck />}
                            </i>
                            <span className={styles.name}>{t(name)}</span>
                            <span className={styles.meta}>
                                {state === "now" ? t("planNow") : to}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
            <span className={styles.heading}>{t("planUpcoming")}</span>
            <div className={styles.entry}>
                <i className={styles.box} />
                <span className={styles.name}>{t("planDeadline")}</span>
                <span className={styles.due}>
                    <FiClock /> {t("planDue")}
                </span>
            </div>
        </div>
    );
}
