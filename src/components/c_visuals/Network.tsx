import { FiDatabase, FiServer, FiUser } from "react-icons/fi";
import { useLanguage } from "../../context/ApplicationContext";
import { useSteps } from "./useSteps";
import styles from "./Network.module.css";

const HOSTS = [
    { x: 34, y: 100, icon: FiUser, label: "hostUser" },
    { x: 34, y: 194, icon: FiUser, label: "hostGuest" },
    { x: 446, y: 100, icon: FiServer, label: "hostServer" },
    { x: 446, y: 194, icon: FiDatabase, label: "hostDatabase" },
];
const SWITCHES = [140, 240, 340];

const ASK = "M140 146 L240 36";
const RULES = SWITCHES.map((x) => `M240 36 L${x} 146`);

type Verdict = "allow" | "deny";

// The first packet of a connection goes to the controller, which then
// installs allow or block rules on the switches.
const STEPS: { paths: string[]; kind?: Verdict; verdict?: Verdict }[] = [
    { paths: ["M34 100 L140 146"] },
    { paths: [ASK] },
    { paths: RULES, kind: "allow", verdict: "allow" },
    { paths: ["M140 146 H340 L446 100"], kind: "allow", verdict: "allow" },
    { paths: [], verdict: "allow" },
    { paths: ["M34 194 L140 146"] },
    { paths: [ASK] },
    { paths: RULES, kind: "deny", verdict: "deny" },
    { paths: [], verdict: "deny" },
    { paths: [], verdict: "deny" },
];

export default function Network() {
    const { t } = useLanguage();
    const { ref, step } = useSteps<SVGSVGElement>(STEPS.length, 850);
    const { paths, kind, verdict } = STEPS[step];

    return (
        <svg
            ref={ref}
            className={styles.network}
            viewBox="0 8 480 236"
            fill="none"
        >
            <path d={[ASK, ...RULES].join(" ")} className={styles.control} />
            <path
                d="M34 100 L140 146 L34 194 M140 146 H340 M446 100 L340 146 L446 194"
                className={styles.wire}
            />
            {paths.map((d) => (
                <path
                    key={`${step} ${d}`}
                    d={d}
                    pathLength="100"
                    className={styles.packet}
                    data-kind={kind}
                />
            ))}

            <circle
                cx="240"
                cy="36"
                r="25"
                className={styles.controller}
                data-verdict={verdict}
            />
            {verdict === "allow" && (
                <path d="M230 37 L237 44 L250 29" className={styles.allow} />
            )}
            {verdict === "deny" && (
                <path
                    d="M232 28 L248 44 M248 28 L232 44"
                    className={styles.deny}
                />
            )}
            <text x="276" y="41" className={styles.label}>
                {t("hostController")}
            </text>

            {SWITCHES.map((x, i) => (
                <g key={x}>
                    <rect
                        x={x - 27}
                        y="128"
                        width="54"
                        height="36"
                        rx="9"
                        className={styles.node}
                    />
                    <path
                        d={`M${x - 13} 141 h24 m-5 -4 l5 4 l-5 4 M${x + 13} 152 h-24 m5 -4 l-5 4 l5 4`}
                        className={styles.arrows}
                    />
                    <text
                        x={x}
                        y="184"
                        textAnchor="middle"
                        className={styles.label}
                    >
                        sw{i + 1}
                    </text>
                </g>
            ))}

            {HOSTS.map(({ x, y, icon: Icon, label }) => (
                <g key={label}>
                    <rect
                        x={x - 21}
                        y={y - 21}
                        width="42"
                        height="42"
                        rx="12"
                        className={styles.node}
                    />
                    <Icon
                        x={x - 10}
                        y={y - 10}
                        size={20}
                        className={styles.icon}
                    />
                    <text
                        x={x}
                        y={y + 38}
                        textAnchor="middle"
                        className={styles.label}
                    >
                        {t(label)}
                    </text>
                </g>
            ))}
        </svg>
    );
}
