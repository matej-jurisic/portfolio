import { useLanguage } from "../../context/ApplicationContext";
import Markdown from "./Markdown";
import { useMarkdown } from "./useMarkdown";

export default function MarkdownFile({ filePath }: { filePath: string }) {
    const { t } = useLanguage();
    const { source, failed } = useMarkdown(filePath);

    if (failed) return <p>{t("markdownNotFound")}</p>;
    return source && <Markdown source={source} />;
}
