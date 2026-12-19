import { createRandom, seedFromString } from './seed.js';

export const fingerprintPatterns = ['tiles', 'arcs', 'waves', 'dots'] as const;

export type FingerprintPattern = (typeof fingerprintPatterns)[number];

export type FingerprintLayer = {
    d: string;
    opacity: number;
    stroke?: number;
};

export const fingerprintWidth = 320;
export const fingerprintHeight = 200;

const tile = 40;
const columns = fingerprintWidth / tile;
const rows = fingerprintHeight / tile;

function drawTiles(random: () => number): FingerprintLayer[] {
    const tones = ['', '', ''];
    const shapes = [
        (x: number, y: number) =>
            `M${x} ${y}h${tile}a${tile} ${tile} 0 0 1-${tile} ${tile}z`,
        (x: number, y: number) =>
            `M${x + tile} ${y}v${tile}a${tile} ${tile} 0 0 1-${tile}-${tile}z`,
        (x: number, y: number) =>
            `M${x + tile} ${y + tile}h-${tile}a${tile} ${tile} 0 0 1 ${tile}-${tile}z`,
        (x: number, y: number) =>
            `M${x} ${y + tile}v-${tile}a${tile} ${tile} 0 0 1 ${tile} ${tile}z`,
        (x: number, y: number) =>
            `M${x} ${y + tile / 2}a${tile / 2} ${tile / 2} 0 0 1 ${tile} 0a${tile / 2} ${tile / 2} 0 0 1-${tile} 0z`,
        (x: number, y: number) => `M${x} ${y}h${tile}v${tile}h-${tile}z`,
        (x: number, y: number) => `M${x} ${y}h${tile}l-${tile} ${tile}z`,
    ];
    const picked = Array.from(
        { length: 3 },
        () => shapes[Math.floor(random() * shapes.length)],
    );

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            if (random() < 0.2) {
                continue;
            }

            const shape = picked[Math.floor(random() * picked.length)];

            tones[Math.floor(random() * tones.length)] += shape(
                column * tile,
                row * tile,
            );
        }
    }

    return tones.map((d, index) => ({ d, opacity: [0.25, 0.55, 0.95][index] }));
}

function drawArcs(random: () => number): FingerprintLayer[] {
    const half = tile / 2;
    let d = '';

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const x = column * tile;
            const y = row * tile;

            d +=
                random() < 0.5
                    ? `M${x + half} ${y}a${half} ${half} 0 0 1-${half} ${half}M${x + tile} ${y + half}a${half} ${half} 0 0 0-${half} ${half}`
                    : `M${x + half} ${y}a${half} ${half} 0 0 0 ${half} ${half}M${x} ${y + half}a${half} ${half} 0 0 1 ${half} ${half}`;
        }
    }

    const width = 12 + Math.round(random() * 10);

    return [
        { d, opacity: 0.35, stroke: width },
        { d, opacity: 0.9, stroke: Math.round(width / 4) },
    ];
}

function drawWaves(random: () => number): FingerprintLayer[] {
    const layers = 5 + Math.floor(random() * 4);
    const step = fingerprintWidth / 8;
    const amplitude = 14 + random() * 16;
    const frequency = 0.5 + random() * 0.7;
    const phase = random() * 6;
    const drift = 0.3 + random() * 0.9;

    return Array.from({ length: layers }, (_, layer) => {
        const base = 30 + (layer * (fingerprintHeight - 30)) / layers;
        const height = (point: number) =>
            base +
            Math.sin(point * frequency + phase + layer * drift) * amplitude;
        let d = `M${-step} ${Math.round(height(-1))}`;

        for (let point = 0; point <= 9; point++) {
            d += `Q${point * step} ${Math.round(height(point))} ${(point + 0.5) * step} ${Math.round((height(point) + height(point + 1)) / 2)}`;
        }

        return {
            d: `${d}V${fingerprintHeight}H${-step}z`,
            opacity: 0.22,
        };
    });
}

function drawDots(random: () => number): FingerprintLayer[] {
    const gap = 16;
    const sizes = ['', '', '', '', ''];
    const centerX = random() * fingerprintWidth;
    const centerY = random() * fingerprintHeight;
    const tilt = random() * 3;
    const scale = 0.02 + random() * 0.03;

    for (let y = gap / 2; y < fingerprintHeight; y += gap) {
        for (let x = gap / 2; x < fingerprintWidth; x += gap) {
            const distance = Math.hypot(x - centerX, y - centerY);
            const field =
                (Math.sin(distance * scale) +
                    Math.cos((x + y * tilt) * scale * 0.7) +
                    2) /
                4;
            const size = Math.min(4, Math.floor(field * 5));

            sizes[size] += `M${x} ${y}h0`;
        }
    }

    return sizes.map((d, index) => ({
        d,
        opacity: 0.4 + index * 0.14,
        stroke: 2 + index * 3,
    }));
}

const drawings: Record<
    FingerprintPattern,
    (random: () => number) => FingerprintLayer[]
> = {
    tiles: drawTiles,
    arcs: drawArcs,
    waves: drawWaves,
    dots: drawDots,
};

export function drawFingerprint(
    value: string,
    pattern?: FingerprintPattern,
): FingerprintLayer[] {
    const random = createRandom(seedFromString(value));
    const chosen =
        fingerprintPatterns[Math.floor(random() * fingerprintPatterns.length)];

    return drawings[pattern ?? chosen](random).filter((layer) => layer.d);
}
