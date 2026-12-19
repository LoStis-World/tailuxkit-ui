import { on } from 'svelte/events';
import { inkIsLight, lightOf, onImageSize } from '@/lib/canvas-image.js';

export type DotOptions = {
    gap: number;
    reach: number;
    invert: boolean;
    onready: (ready: boolean) => void;
};

export function dots(
    image: HTMLImageElement,
    canvas: HTMLCanvasElement,
    { gap, reach, invert, onready }: DotOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (!context) {
        return () => {};
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = Math.max(4, gap);
    let width = 0;
    let height = 0;
    let light: Float32Array = new Float32Array();
    let points = new Float32Array();
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    function arrange() {
        const columns = Math.ceil(width / size);
        const rows = Math.ceil(height / size);
        const bright = inkIsLight(canvas) !== invert;
        const next: number[] = [];

        for (let row = 0; row < rows; row++) {
            for (let column = 0; column < columns; column++) {
                const at = (row * columns + column) * 2;
                const value = bright ? light[at] : 1 - light[at];
                const radius = (value * light[at + 1]) ** 0.7 * size * 0.56;

                if (radius > 0.35) {
                    next.push(
                        (column + 0.5) * size,
                        (row + 0.5) * size,
                        radius,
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
    }

    function draw() {
        if (!context) {
            return;
        }

        context.clearRect(0, 0, width, height);
        context.fillStyle = getComputedStyle(canvas).color;
        context.beginPath();

        for (let i = 0; i < points.length; i += 7) {
            const x = points[i] + points[i + 3];
            const y = points[i + 1] + points[i + 4];

            context.moveTo(x + points[i + 2], y);
            context.arc(x, y, points[i + 2], 0, Math.PI * 2);
        }

        context.fill();
    }

    function tick() {
        let moving = false;

        for (let i = 0; i < points.length; i += 7) {
            let targetX = 0;
            let targetY = 0;

            if (pointer) {
                const x = points[i] - pointer.x;
                const y = points[i + 1] - pointer.y;
                const distance = Math.hypot(x, y) || 1;

                if (distance < reach) {
                    const push =
                        ((1 - distance / reach) ** 2 * reach * 0.6) / distance;

                    targetX = x * push;
                    targetY = y * push;
                }
            }

            points[i + 5] =
                (points[i + 5] + (targetX - points[i + 3]) * 0.09) * 0.8;
            points[i + 6] =
                (points[i + 6] + (targetY - points[i + 4]) * 0.09) * 0.8;
            points[i + 3] += points[i + 5];
            points[i + 4] += points[i + 6];

            moving ||=
                Math.abs(points[i + 5]) + Math.abs(points[i + 6]) > 0.02 ||
                Math.abs(targetX - points[i + 3]) +
                    Math.abs(targetY - points[i + 4]) >
                    0.1;
        }

        draw();
        frame = moving ? requestAnimationFrame(tick) : 0;
    }

    function move(event: PointerEvent | null) {
        if (event) {
            const rect = canvas.getBoundingClientRect();

            pointer = {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top,
            };
        } else {
            pointer = null;
        }

        frame ||= requestAnimationFrame(tick);
    }

    const offs = [
        onImageSize(image, canvas, (nextWidth, nextHeight) => {
            width = nextWidth;
            height = nextHeight;

            const next = lightOf(
                image,
                Math.ceil(width / size),
                Math.ceil(height / size),
            );

            if (!next) {
                onready(false);

                return;
            }

            light = next;
            arrange();
            onready(true);
        }),
    ];

    const theme = new MutationObserver(() => light.length && arrange());

    theme.observe(document.documentElement, {
        attributeFilter: ['class', 'style', 'data-theme'],
    });

    if (!still) {
        offs.push(
            on(canvas, 'pointermove', move),
            on(canvas, 'pointerleave', () => move(null)),
            on(canvas, 'pointercancel', () => move(null)),
        );
    }

    return () => {
        theme.disconnect();
        offs.forEach((off) => off());
        cancelAnimationFrame(frame);
    };
}
