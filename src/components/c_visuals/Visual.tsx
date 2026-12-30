import type { ProjectInfo } from "../../types/ProjectInfo";
import Amplifiers from "./Amplifiers";
import Board from "./Board";
import Dashboard from "./Dashboard";
import Network from "./Network";
import Newspaper from "./Newspaper";
import Planner from "./Planner";
import Processor from "./Processor";
import styles from "./Visuals.module.css";

const visuals = {
    amplifiers: Amplifiers,
    board: Board,
    dashboard: Dashboard,
    network: Network,
    newspaper: Newspaper,
    planner: Planner,
    processor: Processor,
};

/** A small drawing of what a project does. Decorative, so hidden from screen readers. */
export default function Visual({ name }: { name: ProjectInfo["visual"] }) {
    const Drawing = visuals[name];

    return (
        <div className={styles.visual} aria-hidden>
            <Drawing />
        </div>
    );
}
