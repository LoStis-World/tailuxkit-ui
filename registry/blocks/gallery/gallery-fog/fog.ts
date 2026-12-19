import { on } from 'svelte/events';
import { drawCover, layer, onImageSize } from '@/lib/canvas-image.js';

export type FogOptions = {
    brush: number;
    duration: number;
    onready: () => void;
};

type Drip = { x: number; y: number; end: number; speed: number };

const CELL = 6;

export function fog(
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
    surface: HTMLElement,
    { brush, duration, onready }: FogOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (!context) {
        return () => {};
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let clear = new Float32Array();
    let pane: CanvasRenderingContext2D | null = null;
    let mask: CanvasRenderingContext2D | null = null;
    let pixels: ImageData | null = null;
    let drips: Drip[] = [];
    let last: { x: number; y: number } | null = null;
    let travelled = 0;
    let before = 0;
    let frame = 0;

    function wipe(x: number, y: number, radius: number) {
        const left = Math.max(0, Math.floor((x - radius) / CELL));
        const right = Math.min(columns - 1, Math.ceil((x + radius) / CELL));
        const top = Math.max(0, Math.floor((y - radius) / CELL));
        const bottom = Math.min(rows - 1, Math.ceil((y + radius) / CELL));

        for (let row = top; row <= bottom; row++) {
            for (let column = left; column <= right; column++) {
                const distance = Math.hypot(
                    (column + 0.5) * CELL - x,
                    (row + 0.5) * CELL - y,
                );
                const value = Math.min(1, (1 - distance / radius) * 2.5);
                const at = row * columns + column;

                clear[at] = Math.max(clear[at], value);
            }
        }
    }

    function stroke(
        from: { x: number; y: number },
        to: { x: number; y: number },
    ) {
        const length = Math.hypot(to.x - from.x, to.y - from.y);
        const steps = Math.max(1, Math.ceil(length / (brush / 5)));

        for (let i = 0; i <= steps; i++) {
            wipe(
                from.x + ((to.x - from.x) * i) / steps,
                from.y + ((to.y - from.y) * i) / steps,
                brush / 2,
            );
        }

        travelled += length;

        if (!still && travelled > brush * 3.5) {
            travelled = 0;
            drips.push({
                x: to.x + (Math.random() - 0.5) * brush * 0.5,
                y: to.y + brush * 0.3,
                end: to.y + brush * (0.9 + Math.random() * 1.6),
                speed: 50 + Math.random() * 70,
            });
        }
    }

    function draw() {
        if (!context || !pane || !mask || !pixels) {
            return;
        }

        for (let i = 0; i < clear.length; i++) {
            const value = clear[i];

            pixels.data[i * 4 + 3] = value * value * (3 - 2 * value) * 255;
        }

        mask.putImageData(pixels, 0, 0);
        context.globalCompositeOperation = 'source-over';
        context.clearRect(0, 0, width, height);
        context.drawImage(pane.canvas, 0, 0, width, height);
        context.globalCompositeOperation = 'destination-out';
        context.drawImage(mask.canvas, 0, 0, columns * CELL, rows * CELL);
    }

    function tick(now: number) {
        const passed = Math.min(0.05, (now - before) / 1000);
        let open = false;

        before = now;

        for (let i = 0; i < clear.length; i++) {
            if (clear[i] > 0) {
                clear[i] = Math.max(0, clear[i] - (passed * 1000) / duration);
                open = true;
            }
        }

        drips = drips.filter((drip) => {
            drip.y += drip.speed * passed;
            wipe(drip.x, drip.y, 9);

            return drip.y < drip.end && drip.y < height;
        });

        draw();
        frame = open || drips.length ? requestAnimationFrame(tick) : 0;
    }

    function move(event: PointerEvent) {
        if (!pane) {
            return;
        }

        const rect = canvas.getBoundingClientRect();
        const next = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        };

        stroke(last ?? next, next);
        last = next;

        if (!frame) {
            before = performance.now();
            frame = requestAnimationFrame(tick);
        }
    }

    const offs = [
        onImageSize(image, canvas, (nextWidth, nextHeight) => {
            width = nextWidth;
            height = nextHeight;
            columns = Math.ceil(width / CELL);
            rows = Math.ceil(height / CELL);
            clear = new Float32Array(columns * rows);
            mask = layer(columns, rows);
            pixels = new ImageData(columns, rows);
            pane = layer(width / 4, height / 4);

            const small = layer(width / 36, height / 36);
            const middle = layer(width / 14, height / 14);

            if (!pane || !small || !middle) {
                return;
            }

            drawCover(small, image, small.canvas.width, small.canvas.height);
            middle.drawImage(
                small.canvas,
                0,
                0,
                middle.canvas.width,
                middle.canvas.height,
            );
            pane.imageSmoothingQuality = 'high';
            pane.drawImage(
                middle.canvas,
                0,
                0,
                pane.canvas.width,
                pane.canvas.height,
            );
            pane.fillStyle = 'rgb(225 230 235 / 0.28)';
            pane.fillRect(0, 0, pane.canvas.width, pane.canvas.height);

            for (let i = 0; i <= 60; i++) {
                const t = i / 60;

                wipe(
                    width * (0.3 + t * 0.42),
                    height * (0.36 + Math.sin(t * Math.PI * 2) * 0.09),
                    brush / 2,
                );
            }

            draw();
            onready();
        }),
        on(surface, 'pointermove', move),
        on(surface, 'pointerdown', (event) => {
            last = null;
            move(event);
        }),
        on(surface, 'pointerleave', () => (last = null)),
        on(surface, 'pointercancel', () => (last = null)),
    ];

    return () => {
        offs.forEach((off) => off());
        cancelAnimationFrame(frame);
    };
}
