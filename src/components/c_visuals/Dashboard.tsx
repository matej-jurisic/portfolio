import { FiBell, FiPlus } from "react-icons/fi";
import { useLanguage } from "../../context/ApplicationContext";
import styles from "./Dashboard.module.css";
import { useSteps } from "./useSteps";

// Made-up runs: kilometers and minutes. Everything else is calculated.
const RUNS = [
    { day: "02/12", km: 5.2, min: 31.5 },
    { day: "04/12", km: 6.0, min: 35.7 },
    { day: "06/12", km: 4.8, min: 27.8 },
    { day: "09/12", km: 7.5, min: 44.4 },
    { day: "11/12", km: 5.5, min: 31.2 },
    { day: "13/12", km: 8.1, min: 47.0 },
    { day: "16/12", km: 6.4, min: 35.5 },
    { day: "18/12", km: 10.2, min: 58.9 },
    { day: "20/12", km: 5.0, min: 27.2 },
    { day: "23/12", km: 6.3, min: 33.8 },
];
const GOAL_KM = 65;
const START = 4;
const PAUSE = 2;
const RING = 2 * Math.PI * 40;

const paces = RUNS.map(({ km, min }) => min / km);
const slowest = Math.max(...paces);
const fastest = Math.min(...paces);
const points = paces.map((pace, i) => ({
    x: 5 + (i / (RUNS.length - 1)) * 90,
    y: 15 + ((slowest - pace) / (slowest - fastest)) * 70,
}));

function formatPace(pace: number) {
    const seconds = Math.round(pace * 60);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Runs being logged in a tracker, and a dashboard following along */
export default function Dashboard() {
    const { t, language } = useLanguage();
    const { ref, step } = useSteps<HTMLDivElement>(
        RUNS.length - START + 1 + PAUSE,
        1600
    );

    const count = Math.min(START + step, RUNS.length);
    const logged = RUNS.slice(0, count);
    const total = logged.reduce((sum, run) => sum + run.km, 0);
    const progress = Math.min(total / GOAL_KM, 1);
    const reached = progress > 0.999;
    const last = points[count - 1];
    const km = (value: number) =>
        value.toLocaleString(language, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
        });

    return (
        <div ref={ref} className={styles.operum}>
            <div className={`${styles.panel} ${styles.tracker}`}>
                <div className={styles.header}>
                    <strong>{t("runs")}</strong>
                    <span key={count} className={styles.add}>
                        <FiPlus />
                    </span>
                </div>
                <div className={`${styles.row} ${styles.columns}`}>
                    <span>{t("runDate")}</span>
                    <span>km</span>
                    <span>min</span>
                    <span className={styles.formula}>{t("runPace")}</span>
                </div>
                <div className={styles.rows}>
                    {logged
                        .slice(-5)
                        .reverse()
                        .map((run) => (
                            <div key={run.day} className={styles.row}>
                                <span>{run.day}</span>
                                <span>{km(run.km)}</span>
                                <span>{km(run.min)}</span>
                                <span className={styles.formula}>
                                    {formatPace(run.min / run.km)}
                                </span>
                            </div>
                        ))}
                </div>
                <span className={styles.sample}>{t("sampleData")}</span>
            </div>

            <div className={`${styles.panel} ${styles.distance}`}>
                <div className={styles.header}>
                    <span>{t("runDistance")}</span>
                    <strong>{km(total)} km</strong>
                </div>
                <div className={styles.bars}>
                    {RUNS.map((run, i) => (
                        <i key={run.day}>
                            <b
                                style={{
                                    height: `${i < count ? (run.km / 10.2) * 100 : 0}%`,
                                }}
                                data-new={i === count - 1 || undefined}
                            />
                        </i>
                    ))}
                </div>
            </div>

            <div className={`${styles.panel} ${styles.pace}`}>
                <div className={styles.header}>
                    <span>{t("runPace")}</span>
                    <strong>{formatPace(paces[count - 1])}</strong>
                </div>
                <div className={styles.line}>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                        {points.slice(1, count).map((point, i) => (
                            <path
                                key={point.x}
                                d={`M${points[i].x} ${points[i].y} L${point.x} ${point.y}`}
                            />
                        ))}
                    </svg>
                    <i style={{ left: `${last.x}%`, top: `${last.y}%` }} />
                </div>
            </div>

            <div
                className={`${styles.panel} ${styles.goal}`}
                data-reached={reached || undefined}
            >
                <span className={styles.goalLabel}>
                    {reached && <FiBell />}
                    {t(reached ? "goalReached" : "runGoal")}
                </span>
                <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" />
                    <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className={styles.ring}
                        strokeDasharray={`${RING * progress} ${RING}`}
                        transform="rotate(-90 50 50)"
                    />
                    <text x="50" y="58" textAnchor="middle">
                        {Math.round(progress * 100)}%
                    </text>
                </svg>
            </div>
        </div>
    );
}
