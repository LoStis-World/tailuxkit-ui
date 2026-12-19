import { on } from 'svelte/events';
import { drawWords } from '@/lib/canvas-text.js';

export type ParticleOptions = {
    density: number;
    reach: number;
    gust: boolean;
    onready: (ready: boolean) => void;
};

const FIELDS = 7;
const STEPS = 5;

export function particles(
    label: HTMLElement,
    canvas: HTMLCanvasElement,
    { density, reach, gust, onready }: ParticleOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (
        !context ||
        matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
            .matches
    ) {
        return () => {};
    }

    let width = 0;
    let height = 0;
    let bleed = 0;
    let radius = 0;
    let points = new Float32Array();
    let pointer: { x: number; y: number } | null = null;
    let wind = 0;
    let blown = !gust;
    let visible = false;
    let frame = 0;

    function build() {
        if (!context || !label.offsetWidth) {
            return;
        }

        const style = getComputedStyle(label);
        const size = Number.parseFloat(style.fontSize);
        const step = Math.max(1.5, size / density);
        const ratio = Math.min(2, window.devicePixelRatio || 1);

        bleed = size * 0.5;
        radius = size * reach;
        width = label.offsetWidth + bleed * 2;
        height = label.offsetHeight + bleed * 2;
        canvas.style.inset = `${-bleed}px`;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.scale(ratio, ratio);

        const sample = document.createElement('canvas');

        sample.width = Math.ceil(width / step);
        sample.height = Math.ceil(height / step);

        const ink = sample.getContext('2d', { willReadFrequently: true });

        if (!ink) {
            return;
        }

        ink.scale(1 / step, 1 / step);

        const origin = label.getBoundingClientRect();

        drawWords(ink, label, origin.left - bleed, origin.top - bleed);

        const { data } = ink.getImageData(0, 0, sample.width, sample.height);
        const next: number[] = [];

        for (let row = 0; row < sample.height; row++) {
            for (let column = 0; column < sample.width; column++) {
                const cover = data[(row * sample.width + column) * 4 + 3] / 255;

                if (cover > 0.12) {
                    next.push(
                        (column + 0.5) * step,
                        (row + 0.5) * step,
                        Math.sqrt(cover) * step * 0.54,
                        0,
                        0,
                        0,
                        0,
                    );
                }
            }
        }

        points = new Float32Array(next);
        draw();
        onready(points.length > 0);
        start();
    }

    function draw() {
        if (!context) {
            return;
        }

        const { color, caretColor } = getComputedStyle(canvas);

        context.clearRect(0, 0, width, height);
        context.fillStyle = color;
        context.beginPath();

        for (let i = 0; i < points.length; i += FIELDS) {
            dot(context, i);
        }

        context.fill();
        context.fillStyle = caretColor;

        for (let step = 1; step <= STEPS; step++) {
            context.globalAlpha = step / STEPS;
            context.beginPath();

            for (let i = 0; i < points.length; i += FIELDS) {
                const away = Math.hypot(points[i + 3], points[i + 4]);

                if (Math.min(STEPS, Math.ceil(away / 3 - 0.2)) === step) {
                    dot(context, i);
                }
            }

            context.fill();
        }

        context.globalAlpha = 1;
    }

    function dot(target: CanvasRenderingContext2D, i: number) {
        const x = points[i] + points[i + 3];
        const y = points[i + 1] + points[i + 4];

        target.moveTo(x + points[i + 2], y);
        target.arc(x, y, points[i + 2], 0, Math.PI * 2);
    }

    function tick() {
        let moving = false;
        let source = pointer;

        if (wind > 0) {
            const progress = 1 - wind / 80;

            wind--;
            source ??= {
                x: bleed + (width - bleed * 2) * (progress * 1.3 - 0.15),
                y: height / 2 + Math.sin(progress * 7) * height * 0.2,
            };
            moving = true;
        }

        for (let i = 0; i < points.length; i += FIELDS) {
            let targetX = 0;
            let targetY = 0;

            if (source) {
                const x = points[i] - source.x;
                const y = points[i + 1] - source.y;
                const distance = Math.hypot(x, y) || 1;

                if (distance < radius) {
                    const push =
                        ((1 - distance / radius) ** 2 * radius * 0.5) /
                        distance;

                    targetX = (x - y * 0.7) * push;
                    targetY = (y + x * 0.7) * push;
                }
            }

            points[i + 5] =
                (points[i + 5] + (targetX - points[i + 3]) * 0.07) * 0.83;
            points[i + 6] =
                (points[i + 6] + (targetY - points[i + 4]) * 0.07) * 0.83;
            points[i + 3] += points[i + 5];
            points[i + 4] += points[i + 6];

            moving ||=
                Math.abs(points[i + 5]) + Math.abs(points[i + 6]) > 0.02 ||
                Math.abs(targetX - points[i + 3]) +
                    Math.abs(targetY - points[i + 4]) >
                    0.1;
        }

        draw();
        frame = moving && visible ? requestAnimationFrame(tick) : 0;
    }

    function start() {
        if (visible && !blown && points.length) {
            blown = true;
            wind = 80;
        }

        if (visible && points.length) {
            frame ||= requestAnimationFrame(tick);
        }
    }

    function move(event: PointerEvent) {
        const rect = canvas.getBoundingClientRect();

        pointer = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        };
        start();
    }

    function leave() {
        pointer = null;
        start();
    }

    const resize = new ResizeObserver(build);
    const seen = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        start();
    });

    resize.observe(label);
    seen.observe(label);

    const offs = [
        on(label, 'pointerdown', move),
        on(label, 'pointermove', move),
        on(label, 'pointerleave', leave),
        on(label, 'pointercancel', leave),
        on(canvas, 'transitionend', draw),
        on(document.fonts, 'loadingdone', build),
    ];

    return () => {
        resize.disconnect();
        seen.disconnect();
        offs.forEach((off) => off());
        cancelAnimationFrame(frame);
        onready(false);
    };
}
