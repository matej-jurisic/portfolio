import { useEffect, useState } from "react";

/** Loads a markdown file. The source is null until it arrives. */
export function useMarkdown(filePath: string) {
    const [source, setSource] = useState<string | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let cancelled = false;
        setFailed(false);
        setSource(null);

        fetch(filePath)
            .then(async (response) => {
                // The dev server and host answer unknown paths with index.html
                const type = response.headers.get("Content-Type");
                if (!response.ok || type?.includes("text/html")) {
                    throw new Error(filePath + " not found!");
                }
                const text = await response.text();
                if (!cancelled) setSource(text.replace(/\r\n/g, "\n"));
            })
            .catch((error) => {
                console.error(error);
                if (!cancelled) setFailed(true);
            });

        return () => {
            cancelled = true;
        };
    }, [filePath]);

    return { source, failed };
}
