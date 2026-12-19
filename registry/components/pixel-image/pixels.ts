import { drawCover, layer, onImageSize } from '@/lib/canvas-image.js';
import { observer } from '@/lib/observer.js';
import { scrollTimeline } from '@/lib/scroll-timeline.js';

export type PixelOptions = {
    columns: number;
    duration: number;
    trigger: 'enter' | 'scroll';
};

const LEVELS = 4;

function noise(column: number, row: number, level: number): number {
    const value =
        Math.sin(column * 127.1 + row * 311.7 + level * 74.7) * 43758.5453;

    return value - Math.floor(value);
}

export function pixels(
    image: HTMLImageElement,
    canvas: HTMLCanvasElement,
    { columns, duration, trigger }: PixelOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (!context || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return () => {};
    }

    const start = Math.max(2, Math.round(columns));
    let tiles: HTMLCanvasElement[] = [];
    let rows = 1;
    let width = 0;
    let height = 0;
    let progress = 0;
    let frame = 0;

    function draw() {
        if (!context || !tiles.length) {
            return;
        }

        context.clearRect(0, 0, width, height);

        if (progress >= 1) {
            return;
        }

        const level = Math.floor(progress * LEVELS);
        const part = progress * LEVELS - level;
        const across = start * 2 ** level;
        const down = rows * 2 ** level;

        context.imageSmoothingEnabled = false;
        context.drawImage(tiles[level], 0, 0, width, height);

        for (let row = 0; row < down; row++) {
            const top = Math.round((row * height) / down);
            const bottom = Math.round(((row + 1) * height) / down);

            for (let column = 0; column < across; column++) {
                if (noise(column, row, level) >= part) {
                    continue;
                }

                const left = Math.round((column * width) / across);
                const right = Math.round(((column + 1) * width) / across);

                if (level === LEVELS - 1) {
                    context.clearRect(left, top, right - left, bottom - top);
                } else {
                    context.drawImage(
                        tiles[level + 1],
                        column * 2,
                        row * 2,
                        2,
                        2,
                        left,
                        top,
                        right - left,
                        bottom - top,
                    );
                }
            }
        }
    }

    function show(next: number) {
        const value = Math.min(1, Math.max(0, next));

        if (value !== progress) {
            progress = value;
            draw();
        }
    }

    function play() {
        const begin = performance.now();

        function step(now: number) {
            show((now - begin) / duration);

            if (progress < 1) {
                frame = requestAnimationFrame(step);
            }
        }

        frame = requestAnimationFrame(step);
    }

    let stop: (() => void) | undefined;

    const off = onImageSize(image, canvas, (nextWidth, nextHeight) => {
        width = nextWidth;
        height = nextHeight;
        rows = Math.max(1, Math.round((start * height) / width));
        tiles = Array.from({ length: LEVELS }, (_, level) => {
            const tile = layer(start * 2 ** level, rows * 2 ** level)!;

            drawCover(tile, image, tile.canvas.width, tile.canvas.height);

            return tile.canvas;
        });
        draw();

        stop ??=
            trigger === 'scroll'
                ? scrollTimeline(canvas, {
                      range: 'cover',
                      onProgress: (value) => show((value - 0.12) / 0.4),
                  }).destroy
                : observer({
                      elements: canvas,
                      options: { threshold: 0.35 },
                      callback: (_, visible) => visible && play(),
                  });
    });

    return () => {
        off();
        stop?.();
        cancelAnimationFrame(frame);
    };
}
