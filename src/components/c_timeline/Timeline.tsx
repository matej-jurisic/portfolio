import { Link } from "react-router-dom";
import { useLanguage } from "../../context/ApplicationContext";
import type { TimelineEvent } from "../../types/TimelineEvent";
import styles from "./Timeline.module.css";

interface TimelineProps {
    title: string;
    events: TimelineEvent[];
}

export default function Timeline({ title, events }: TimelineProps) {
    const { t } = useLanguage();

    const period = ({ from, to }: TimelineEvent) =>
        from ? `${from} – ${to ?? t("present")}` : to;

    return (
        <section className={styles.section}>
            <h2>{title}</h2>
            <ul className={styles.list}>
                {events.map((event) => (
                    <li key={event.name} className={styles.item}>
                        <span className={styles.period}>{period(event)}</span>
                        <div>
                            <h3 className={styles.name}>{t(event.name)}</h3>
                            <p className={styles.place}>{t(event.place)}</p>
                            {event.note && (
                                <p className={styles.note}>
                                    {event.link ? (
                                        <Link to={event.link} viewTransition>
                                            {t(event.note)}
                                        </Link>
                                    ) : (
                                        t(event.note)
                                    )}
                                </p>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
