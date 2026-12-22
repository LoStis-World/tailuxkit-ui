import {
    combine,
    contrast,
    saturation,
    tint,
    tone,
    warmth,
    type ColorMatrix,
} from './color-matrix.js';

export type ImageFilter = {
    colors: (primary: number[]) => ColorMatrix;
    vignette?: number;
};

export const FILTERS = {
    none: { colors: () => combine() },
    vivid: { colors: () => combine(saturation(1.4), contrast(1.15)) },
    golden: {
        colors: () =>
            combine(
                saturation(1.1),
                warmth(0.8),
                tone([0.09, 0.05, 0.02], [1.06, 0.99, 0.86]),
            ),
        vignette: 0.35,
    },
    harbor: {
        colors: () =>
            combine(
                saturation(0.85),
                tone([0.02, 0.07, 0.13], [0.93, 1, 1.05]),
            ),
        vignette: 0.2,
    },
    dusk: {
        colors: () =>
            combine(
                saturation(0.95),
                contrast(1.05),
                tone([0.13, 0.04, 0.16], [1.08, 0.92, 0.84]),
            ),
        vignette: 0.3,
    },
    meadow: {
        colors: () =>
            combine(
                saturation(0.9),
                tone([0.05, 0.1, 0.06], [1.02, 1.03, 0.88]),
            ),
    },
    faded: {
        colors: () =>
            combine(
                saturation(0.65),
                tone([0.16, 0.15, 0.15], [0.96, 0.95, 0.92]),
            ),
    },
    paper: {
        colors: () =>
            combine(
                saturation(0.1),
                tone([0.14, 0.09, 0.05], [1.02, 0.94, 0.82]),
            ),
        vignette: 0.2,
    },
    silver: {
        colors: () =>
            combine(saturation(0), tone([0.07, 0.07, 0.08], [1, 1, 1])),
    },
    noir: {
        colors: () => combine(saturation(0), contrast(1.45)),
        vignette: 0.55,
    },
    tint: { colors: tint },
} satisfies Record<string, ImageFilter>;

export type ImageFilterName = keyof typeof FILTERS;

export function drawVignette(
    context: CanvasRenderingContext2D,
    amount: number,
    x: number,
    y: number,
    width: number,
    height: number,
): void {
    if (!amount) {
        return;
    }

    const shade = context.createRadialGradient(0, 0, 0.45, 0, 0, 1);

    shade.addColorStop(0, 'rgb(0 0 0 / 0)');
    shade.addColorStop(1, `rgb(0 0 0 / ${amount})`);
    context.save();
    context.globalCompositeOperation = 'source-atop';
    context.beginPath();
    context.rect(x, y, width, height);
    context.clip();
    context.translate(x + width / 2, y + height / 2);
    context.scale(width * Math.SQRT1_2, height * Math.SQRT1_2);
    context.fillStyle = shade;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
}
