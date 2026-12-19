import { inkIsLight, lightOf, onImageSize } from '@/lib/canvas-image.js';
import { scrollTimeline } from '@/lib/scroll-timeline.js';

export type PlotterOptions = {
    gap: number;
    photo: boolean;
    track: Element | null;
};

const STEP = 1.5;
const DRAWN = 0.82;

export function plotter(
    image: HTMLImageElement,
    canvas: HTMLCanvasElement,
    { gap, photo, track }: PlotterOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (!context || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return () => {};
    }

    const size = Math.max(4, gap);
    let width = 0;
    let height = 0;
    let light: Float32Array | null = null;
    let points = new Float32Array();
    let drawn = 0;
    let target = 0;
    let progress = 0;
    let frame = 0;

    function trace() {
        if (!light) {
            return;
        }

        const columns = Math.ceil(width / STEP);
        const rows = Math.ceil(height / size);
        const negative = inkIsLight(canvas);
        const next = new Float32Array(columns * rows * 2);
        let phase = 0;

        for (let row = 0; row < rows; row++) {
            for (let n = 0; n < columns; n++) {
                const column = row % 2 ? columns - 1 - n : n;
                const at = (row * columns + column) * 2;
                const value = negative ? light[at] : 1 - light[at];
                const weight = value * light[at + 1];
                const to = (row * columns + n) * 2;

                phase += STEP * (0.25 + weight * 1.15);
                next[to] = column * STEP;
                next[to + 1] =
                    (row + 0.5) * size +
                    Math.sin(phase) * weight ** 0.8 * size * 0.5;
            }
        }

        points = next;
        drawn = 0;
        draw();
    }

    function draw() {
        if (!context || !points.length) {
            return;
        }

        const last = photo ? DRAWN : 1;
        const end = Math.floor(
            (points.length / 2) * Math.min(1, progress / last),
        );
        const reveal = photo
            ? Math.max(0, (progress - DRAWN) / (1 - DRAWN))
            : 0;

        image.style.opacity = String(reveal);
        canvas.style.opacity = String(1 - reveal);

        if (end < drawn || !drawn) {
            drawn = 0;
            context.clearRect(0, 0, width, height);
        }

        if (end <= drawn) {
            return;
        }

        const from = Math.max(0, drawn - 1);

        context.strokeStyle = getComputedStyle(canvas).color;
        context.lineWidth = 1.1;
        context.lineJoin = 'round';
        context.beginPath();
        context.moveTo(points[from * 2], points[from * 2 + 1]);

        for (let i = from + 1; i < end; i++) {
            context.lineTo(points[i * 2], points[i * 2 + 1]);
        }

        context.stroke();
        drawn = end;
    }

    function tick() {
        progress += (target - progress) * 0.14;

        if (Math.abs(target - progress) < 0.0005) {
            progress = target;
        }

        draw();
        frame = progress === target ? 0 : requestAnimationFrame(tick);
    }

    const off = onImageSize(image, canvas, (nextWidth, nextHeight) => {
        width = nextWidth;
        height = nextHeight;
        light = lightOf(
            image,
            Math.ceil(width / STEP),
            Math.ceil(height / size),
            width,
            height,
        );
        trace();
    });

    const scroll = scrollTimeline(track ?? canvas, {
        range: track ? 'contain' : 'cover',
        onProgress: (value) => {
            target = Math.min(
                1,
                Math.max(0, track ? value / 0.9 : (value - 0.15) / 0.45),
            );
            frame ||= requestAnimationFrame(tick);
        },
    });

    const theme = new MutationObserver(trace);

    theme.observe(document.documentElement, {
        attributeFilter: ['class', 'style', 'data-theme'],
    });

    return () => {
        off();
        scroll.destroy();
        theme.disconnect();
        cancelAnimationFrame(frame);
        image.style.opacity = '';
    };
}
