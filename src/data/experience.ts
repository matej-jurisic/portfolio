import type { TimelineEvent } from "../types/TimelineEvent";

export const work: TimelineEvent[] = [
    {
        name: "adnetRole",
        place: "adnet",
        note: "adnetRailways",
        from: 2023,
    },
];

export const education: TimelineEvent[] = [
    {
        name: "masters",
        place: "fer",
        from: 2025,
    },
    {
        name: "bachelors",
        place: "fer",
        note: "bachelorsThesis",
        link: "/projects/lvgl_f32c",
        from: 2022,
        to: 2025,
    },
    {
        name: "technician",
        place: "tsrb",
        note: "technicianProject",
        link: "/projects/logisim_cpu",
        to: 2022,
    },
];
