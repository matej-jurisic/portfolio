export interface TimelineEvent {
    /** Translation keys */
    name: string;
    place: string;
    note?: string;
    from?: number;
    /** Left out while ongoing */
    to?: number;
    /** Project page the note links to */
    link?: string;
}
