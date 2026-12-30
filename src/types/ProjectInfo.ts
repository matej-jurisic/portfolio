export interface ProjectInfo {
    pathName: string;
    /** Translation keys */
    name: string;
    description: string;
    context: string;
    tech: string[];
    /** Lights the page while the project is hovered or open */
    color: string;
    visual:
        | "amplifiers"
        | "board"
        | "dashboard"
        | "network"
        | "newspaper"
        | "planner"
        | "processor";
    /** Columns taken in the six-column grid */
    span: 2 | 3 | 4;
    live?: string;
    /** Shown on the front page */
    selected?: boolean;
}
