import Timeline from "../components/c_timeline/Timeline";
import { useLanguage } from "../context/ApplicationContext";
import { education, work } from "../data/experience";

export default function Experience() {
    const { t } = useLanguage();

    return (
        <>
            <h1>{t("experienceTitle")}</h1>
            <Timeline title={t("work")} events={work} />
            <Timeline title={t("education")} events={education} />
        </>
    );
}
