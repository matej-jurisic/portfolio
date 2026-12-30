import type { CSSProperties } from "react";
import { FiCheck } from "react-icons/fi";
import { useLanguage } from "../../context/ApplicationContext";
import styles from "./Newspaper.module.css";
import { useSteps } from "./useSteps";

// The last column only shows where there is room for it
const ROOMS = [
    "paperLibrary",
    "paperAttic",
    "paperBlueRoom",
    "paperStudy",
    "paperKitchen",
    "paperParlour",
];
const SEALED = "paperAttic";
const SCENE = "paperStudy";

// Column and row of every player, for each step that shows the plan
const PLAYERS = [
    { id: "A", path: [[0, 0], [1, 1], [1, 0]] },
    { id: "I", path: [[0, 1], [0, 1], [0, 0]] },
    { id: "L", path: [[1, 1], [0, 0], [1, 0]] },
    { id: "M", path: [[2, 1], [2, 0], [2, 0]] },
];

const SUSPECTS = [
    { name: "paperDoctor", votes: 1 },
    { name: "paperGardener", votes: 3 },
    { name: "paperActress", votes: 0 },
    { name: "paperColonel", votes: 0 },
];
const ACCUSED = "paperGardener";

// What happens on the TV and on one player's phone at the same time
const STEPS = [
    { stamp: "paperAct1", rumour: "paperRumour1", clues: 4, time: "14:32" },
    { stamp: "paperAct1", rumour: "paperRumour2", clues: 7, time: "06:10" },
    { stamp: "paperInterval", rumour: "paperOnePage", clues: 8, time: "08:20" },
    { stamp: "paperAct2", rumour: "paperRumour3", clues: 9, time: "11:45" },
    { stamp: "paperAccused", rumour: "paperVerdict", time: "00:00" },
];
const LAB = 2;
const VOTE = STEPS.length - 1;

/** One night in five steps: the TV's front page with a player's phone beside it */
export default function Newspaper() {
    const { t } = useLanguage();
    const { ref, step } = useSteps<HTMLDivElement>(STEPS.length, 3800);
    const { stamp, rumour, clues, time } = STEPS[step];
    const voting = step === VOTE;
    const planStep = Math.min(step, 2);

    return (
        <div ref={ref} className={styles.scene}>
            <div className={styles.cards}>
                <QrCard label={t("paperDoor")} name={t("paperLibrary")} />
                <QrCard label={t("paperWitness")} name={t("paperCook")} />
            </div>

            <div className={styles.paper}>
                <div className={styles.masthead}>
                    <strong>Dead Drop</strong>
                    <span key={stamp} className={styles.stamp}>
                        {t(stamp)}
                    </span>
                </div>
                {voting ? (
                    <div className={styles.ballots}>
                        {SUSPECTS.map(({ name, votes }) => (
                            <div
                                key={name}
                                data-accused={name === ACCUSED || undefined}
                            >
                                <span>{t(name)}</span>
                                <span className={styles.votes}>
                                    {Array.from({ length: votes }, (_, i) => (
                                        <i key={i} />
                                    ))}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : step === LAB ? (
                    <div className={styles.delivery}>
                        <div className={styles.printer}>
                            <i className={styles.page} />
                        </div>
                        <div>
                            <span className={styles.label}>
                                {t("paperAtPrinter")}
                            </span>
                            <strong className={styles.called}>Ana</strong>
                            <span className={styles.next}>
                                {t("paperNext")}
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className={styles.plan}>
                        {ROOMS.map((room) => {
                            const sealed = room === SEALED && step < LAB;
                            return (
                                <div
                                    key={room}
                                    className={styles.room}
                                    data-sealed={sealed || undefined}
                                    data-scene={room === SCENE || undefined}
                                >
                                    {t(room)}
                                </div>
                            );
                        })}
                        {PLAYERS.map(({ id, path }, i) => (
                            <i
                                key={id}
                                className={styles.player}
                                data-wide={path[0][0] === 2 || undefined}
                                style={
                                    {
                                        "--column": path[planStep][0],
                                        "--row": path[planStep][1],
                                        "--seat": i % 3,
                                    } as CSSProperties
                                }
                            >
                                {id}
                            </i>
                        ))}
                    </div>
                )}
                <span className={styles.label}>
                    {t(
                        voting
                            ? "paperHouseSays"
                            : step === LAB
                              ? "paperPrinter"
                              : "paperOverheard"
                    )}
                </span>
                <p key={rumour} className={styles.rumour}>
                    {t(rumour)}
                </p>
            </div>

            <div className={styles.phone}>
                <div className={styles.status}>
                    <strong>Ana</strong>
                    <span>{time}</span>
                </div>
                <div key={step} className={styles.screen}>
                    <PhoneScreen step={step} />
                </div>
                {clues && (
                    <div className={styles.journal}>
                        <span>{t("paperJournal")}</span>
                        <span>{clues}</span>
                    </div>
                )}
            </div>
        </div>
    );
}

function PhoneScreen({ step }: { step: number }) {
    const { t } = useLanguage();

    if (step === VOTE) {
        return (
            <>
                <span className={styles.label}>{t("paperVote")}</span>
                <ul className={styles.choices}>
                    {SUSPECTS.map(({ name }) => (
                        <li key={name} data-picked={name === ACCUSED || undefined}>
                            {t(name)}
                            {name === ACCUSED && <FiCheck />}
                        </li>
                    ))}
                </ul>
            </>
        );
    }
    if (step === 1) {
        return (
            <>
                <span className={styles.label}>{t("paperQuestioning")}</span>
                <strong className={styles.title}>{t("paperCook")}</strong>
                <p className={styles.question}>{t("paperQuestion")}</p>
                <p className={styles.answer}>{t("paperAnswer")}</p>
            </>
        );
    }
    const [label, title, text] =
        step === 0
            ? ["paperScanned", "paperLibrary", "paperGlance"]
            : step === LAB
              ? ["paperLabResult", "paperGlass", "paperTraces"]
              : ["paperFound", "paperAttic", "paperLetter"];
    return (
        <>
            <span className={styles.label}>{t(label)}</span>
            <strong className={styles.title}>{t(title)}</strong>
            <p className={styles.slip}>{t(text)}</p>
        </>
    );
}

// Looks like a QR code, but doesn't encode anything
const SIZE = 17;
const FINDERS = [[0, 0], [SIZE - 5, 0], [0, SIZE - 5]];
const DOTS = Array.from({ length: SIZE * SIZE }, (_, i) => [
    i % SIZE,
    Math.floor(i / SIZE),
]).filter(
    ([x, y]) =>
        (x * 7 + y * 11 + x * y * 3) % 5 < 2 &&
        !FINDERS.some(
            ([fx, fy]) => x >= fx - 1 && x <= fx + 5 && y >= fy - 1 && y <= fy + 5
        )
);
const QR_PATH = DOTS.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("");

function QrCard({ label, name }: { label: string; name: string }) {
    return (
        <div className={styles.card}>
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} shapeRendering="crispEdges">
                <path d={QR_PATH} />
                {FINDERS.map(([x, y]) => (
                    <path
                        key={`${x}-${y}`}
                        fillRule="evenodd"
                        d={`M${x} ${y}h5v5h-5z M${x + 1} ${y + 1}v3h3v-3z M${x + 2} ${y + 2}h1v1h-1z`}
                    />
                ))}
            </svg>
            <span className={styles.label}>{label}</span>
            <strong>{name}</strong>
        </div>
    );
}
