import styles from "./Board.module.css";

const CHART = [22, 34, 28, 44, 38, 50];

/** LVGL widgets on a monitor, driven by the FPGA board below it */
export default function Board() {
    return (
        <svg className={styles.board} viewBox="0 0 300 262" fill="none">
            <path d="M150 170 V206" className={styles.cable} />
            <rect
                x="12"
                y="2"
                width="276"
                height="170"
                rx="12"
                className={styles.frame}
            />

            <text x="28" y="26" className={styles.label}>
                39 FPS
            </text>
            <circle cx="72" cy="92" r="32" className={styles.track} />
            <circle
                cx="72"
                cy="92"
                r="32"
                pathLength="100"
                strokeDasharray="28 100"
                className={styles.spinner}
            />

            <rect
                x="130"
                y="16"
                width="142"
                height="74"
                rx="8"
                className={styles.widget}
            />
            {CHART.map((height, i) => (
                <rect
                    key={i}
                    x={142 + i * 20.5}
                    y={82 - height}
                    width="13"
                    height={height}
                    rx="3"
                    className={styles.bar}
                    style={{ animationDelay: `${i * -0.45}s` }}
                />
            ))}

            <path d="M134 110 H268" className={styles.sliderTrack} />
            <path
                d="M134 110 H268"
                pathLength="100"
                className={styles.sliderFill}
            />
            <circle cx="134" cy="110" r="8" className={styles.sliderKnob} />

            <rect
                x="130"
                y="132"
                width="66"
                height="28"
                rx="7"
                className={styles.button}
            />
            <text
                x="163"
                y="151"
                textAnchor="middle"
                className={styles.buttonLabel}
            >
                Start
            </text>
            <rect
                x="222"
                y="134"
                width="46"
                height="24"
                rx="12"
                className={styles.toggle}
            />
            <circle cx="234" cy="146" r="8.5" className={styles.toggleKnob} />

            <rect
                x="76"
                y="204"
                width="148"
                height="56"
                rx="8"
                className={styles.frame}
            />
            <rect
                x="144"
                y="216"
                width="32"
                height="32"
                rx="4"
                className={styles.chip}
            />
            {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} className={styles.pins}>
                    <circle cx={90 + i * 8} cy="211" r="1.8" />
                    <circle cx={90 + i * 8} cy="253" r="1.8" />
                    <circle cx={180 + i * 8} cy="211" r="1.8" />
                    <circle cx={180 + i * 8} cy="253" r="1.8" />
                </g>
            ))}
            <text x="87" y="237" className={styles.label}>
                ULX3S
            </text>
            <circle cx="206" cy="232" r="4" className={styles.led} />
        </svg>
    );
}
