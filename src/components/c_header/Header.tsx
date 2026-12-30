import { Link } from "react-router-dom";
import Controls from "../c_controls/Controls";
import Navigation from "../c_navigation/Navigation";
import styles from "./Header.module.css";

export default function Header() {
    return (
        <header className={`${styles.header} no-print`}>
            <Link to="/" viewTransition className={styles.name}>
                Matej<span> Jurišić</span>
            </Link>
            <Navigation />
            <Controls />
        </header>
    );
}
