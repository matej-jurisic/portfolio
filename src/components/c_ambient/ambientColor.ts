type Rgb = [number, number, number];

const DEFAULT_COLOR = "#3b8fd0";

function toRgb(hex: string): Rgb {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** The color the light behind the page is easing towards */
export const ambient = { target: toRgb(DEFAULT_COLOR) };

export function setAmbient(color: string | null) {
    ambient.target = toRgb(color ?? DEFAULT_COLOR);
}
