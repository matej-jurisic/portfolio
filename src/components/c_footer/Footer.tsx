import { contact } from "../../data/contact";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={`${styles.footer} no-print`}>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <div className={styles.links}>
                <a href={contact.github}>GitHub</a>
                <a href={contact.linkedin}>LinkedIn</a>
            </div>
        </footer>
    );
}
