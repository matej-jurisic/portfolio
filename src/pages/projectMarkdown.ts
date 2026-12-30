/**
 * Project files are complete documents. The page draws the title, tagline
 * and repository link itself, so they are taken out of the body.
 */
export function splitProject(source: string) {
    const repo = source.match(/^\[!\[[^\]]*\]\([^)]*\)\]\(([^)]+)\)\s*$/m);
    let body = source
        .replace(/^#\s.+\n+/, "")
        .replace(/^\*\*.+\*\*[ \t]*\n+/, "")
        .replace(/^---$/gm, "");
    if (repo) body = body.replace(repo[0], "\n");

    return { body, repo: repo?.[1] };
}
