import { on } from 'svelte/events';
import { scrollTimeline } from '@/lib/scroll-timeline.js';

export type DotMorphShape = string | { path: string; size?: number };

export type MorphOptions = {
    shapes: DotMorphShape[];
    count: number;
    size: number;
    track: Element | null;
    progress: number | undefined;
};

export type MorphHandle = {
    seek: (progress: number) => void;
    destroy: () => void;
};

const SAMPLE = 3;

function random(seed: number): () => number {
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);

        value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);

        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

function ease(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function sample(
    shape: DotMorphShape,
    font: (size: number) => string,
    width: number,
    height: number,
    count: number,
    seed: number,
): Float32Array {
    const ink = document.createElement('canvas');

    ink.width = Math.max(1, Math.ceil(width / SAMPLE));
    ink.height = Math.max(1, Math.ceil(height / SAMPLE));

    const context = ink.getContext('2d', { willReadFrequently: true });
    const points = new Float32Array(count * 2);

    if (!context) {
        return points;
    }

    context.scale(1 / SAMPLE, 1 / SAMPLE);

    if (typeof shape === 'string') {
        context.font = font(height * 0.8);

        const fit = Math.min(
            1,
            (width * 0.92) / context.measureText(shape).width,
        );

        context.font = font(height * 0.8 * fit);
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(shape, width / 2, height / 2);
    } else {
        const box = shape.size ?? 24;
        const scale = (Math.min(width, height) * 0.86) / box;

        context.translate(
            width / 2 - (box * scale) / 2,
            height / 2 - (box * scale) / 2,
        );
        context.scale(scale, scale);
        context.fill(new Path2D(shape.path));
    }

    const { data } = context.getImageData(0, 0, ink.width, ink.height);
    const inside: number[] = [];

    for (let row = 0; row < ink.height; row++) {
        for (let column = 0; column < ink.width; column++) {
            if (data[(row * ink.width + column) * 4 + 3] > 128) {
                inside.push(column, row);
            }
        }
    }

    const cells = inside.length / 2;
    const next = random(seed);

    if (!cells) {
        for (let i = 0; i < count; i++) {
            points[i * 2] = width / 2;
            points[i * 2 + 1] = height / 2;
        }

        return points;
    }

    for (let i = 0; i < count; i++) {
        const cell = Math.min(
            cells - 1,
            Math.floor(((i + next()) / count) * cells),
        );

        points[i * 2] = (inside[cell * 2] + next()) * SAMPLE;
        points[i * 2 + 1] = (inside[cell * 2 + 1] + next()) * SAMPLE;
    }

    const order = Array.from({ length: count }, (_, i) => i).sort(
        (a, b) => points[a * 2] - points[b * 2],
    );

    return Float32Array.from(
        order.flatMap((i) => [points[i * 2], points[i * 2 + 1]]),
    );
}

export function morph(
    canvas: HTMLCanvasElement,
    { shapes, count, size, track, progress }: MorphOptions,
): MorphHandle {
    const context = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let frames: Float32Array[] = [];
    let at = progress ?? 0;
    let frame = 0;

    function build() {
        if (!context || !canvas.clientWidth || !shapes.length) {
            return;
        }

        const ratio = Math.min(2, window.devicePixelRatio || 1);
        const style = getComputedStyle(canvas);

        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);

        const font = (size: number) =>
            `${style.fontStyle} ${style.fontWeight} ${size}px ${style.fontFamily}`;

        frames = shapes.map((shape, i) =>
            sample(shape, font, width, height, count, i + 1),
        );
        draw();
    }

    function draw() {
        frame = 0;

        if (!context || !frames.length) {
            return;
        }

        const last = frames.length - 1;
        const position = Math.min(1, Math.max(0, at)) * last;
        const index = Math.min(last - 1, Math.floor(position));
        const local = calm
            ? Math.round(position - index)
            : position - Math.max(0, index);
        const from = frames[Math.max(0, index)];
        const to = frames[Math.max(0, Math.min(last, index + 1))];
        const radius = size / 2;
        const lift = height * 0.06;

        context.clearRect(0, 0, width, height);
        context.fillStyle = getComputedStyle(canvas).color;
        context.beginPath();

        for (let i = 0; i < count; i++) {
            const delay = (i / count) * 0.3;
            const t = ease(
                Math.min(1, Math.max(0, (local - 0.1 - delay) / 0.6)),
            );
            const x = from[i * 2] + (to[i * 2] - from[i * 2]) * t;
            const y =
                from[i * 2 + 1] +
                (to[i * 2 + 1] - from[i * 2 + 1]) * t +
                Math.sin(t * Math.PI) * lift * ((i % 7) / 3 - 1);

            context.moveTo(x + radius, y);
            context.arc(x, y, radius, 0, Math.PI * 2);
        }

        context.fill();
    }

    function seek(next: number) {
        at = next;
        frame ||= requestAnimationFrame(draw);
    }

    const resize = new ResizeObserver(build);

    resize.observe(canvas);

    const scroll =
        progress === undefined
            ? scrollTimeline(track ?? canvas, {
                  range: track ? 'contain' : 'cover',
                  onProgress: (value) =>
                      seek(
                          track
                              ? value
                              : Math.min(1, Math.max(0, (value - 0.2) / 0.6)),
                      ),
              })
            : undefined;

    const offs = [
        on(canvas, 'transitionend', draw),
        on(document.fonts, 'loadingdone', build),
    ];

    return {
        seek,
        destroy() {
            resize.disconnect();
            scroll?.destroy();
            offs.forEach((off) => off());
            cancelAnimationFrame(frame);
        },
    };
}
