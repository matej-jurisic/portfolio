import { FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
import { useLanguage } from "../../context/ApplicationContext";
import styles from "./Amplifiers.module.css";

const AMPS = [
    { name: "ampStage", volume: 80 },
    { name: "ampBar", volume: 45 },
    { name: "ampTerrace", volume: 60 },
];

// Every wave runs the same animation, so all rooms stay in sync.
function Wave({ bars }: { bars: number }) {
    return (
        <div className={styles.wave}>
            {Array.from({ length: bars }, (_, i) => (
                <i
                    key={i}
                    style={{
                        animationDelay: `${-((i * 37) % 19) / 10}s`,
                        animationDuration: `${1.1 + ((i * 13) % 7) / 10}s`,
                    }}
                />
            ))}
        </div>
    );
}

/** The Maestro app with its list of amps, streaming to each of them */
export default function Amplifiers() {
    const { t } = useLanguage();

    return (
        <div className={styles.system}>
            <div className={styles.maestro}>
                <div className={styles.sidebar}>
                    <strong>Maestro</strong>
                    <span className={styles.label}>{t("ampList")}</span>
                    <ul>
                        {AMPS.map(({ name, volume }) => (
                            <li key={name}>
                                <span className={styles.online} />
                                {t(name)}
                                <span className={styles.volume}>{volume}%</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={styles.player}>
                    <span className={styles.label}>{t("nowPlaying")}</span>
                    <Wave bars={30} />
                    <span className={styles.progress} />
                    <div className={styles.controls}>
                        <FaStepBackward />
                        <span className={styles.pause}>
                            <FaPause />
                        </span>
                        <FaStepForward />
                    </div>
                </div>
            </div>
            <div className={styles.amps}>
                {AMPS.map(({ name }) => (
                    <div key={name} className={styles.amp}>
                        <span>{t(name)}</span>
                        <Wave bars={16} />
                    </div>
                ))}
            </div>
        </div>
    );
}
