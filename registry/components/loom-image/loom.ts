import { drawCover, layer } from '@/lib/canvas-image.js';

export type LoomOptions = {
    thread: number;
    duration: number;
};

export type Loom = {
    show: (image: HTMLImageElement) => void;
    destroy: () => void;
};

const FRONT = 9;

function texture(cell: number): HTMLCanvasElement {
    const tile = layer(cell * 2, cell * 2)!;

    for (const at of [0, 1, 2, 3]) {
        const column = at % 2;
        const row = at >> 1;
        const x = column * cell;
        const y = row * cell;
        const upright = column === row;
        const round = tile.createLinearGradient(
            x,
            y,
            upright ? x + cell : x,
            upright ? y : y + cell,
        );

        round.addColorStop(0, '#2e2e2e');
        round.addColorStop(0.3, '#9c9c9c');
        round.addColorStop(0.6, '#848484');
        round.addColorStop(1, '#262626');
        tile.fillStyle = round;
        tile.fillRect(x, y, cell, cell);
    }

    return tile.canvas;
}

export function loom(
    canvas: HTMLCanvasElement,
    { thread, duration }: LoomOptions,
): Loom {
    const context = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = Math.max(3, thread);
    let picture: HTMLImageElement | null = null;
    let cloth: HTMLCanvasElement | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;

    function weave(image: HTMLImageElement): HTMLCanvasElement {
        const ratio = canvas.width / width;
        const columns = Math.ceil(width / size);
        const rows = Math.ceil(height / size);
        const threads = layer(columns, rows)!;
        const next = layer(canvas.width, canvas.height)!;

        drawCover(threads, image, width / size, height / size);
        next.imageSmoothingEnabled = false;
        next.drawImage(
            threads.canvas,
            0,
            0,
            columns * size * ratio,
            rows * size * ratio,
        );
        next.globalAlpha = 0.5;
        drawCover(next, image, canvas.width, canvas.height);
        next.globalAlpha = 1;
        next.globalCompositeOperation = 'overlay';

        const cell = Math.max(2, Math.round(size * ratio));
        const pattern = next.createPattern(texture(cell), 'repeat');

        if (pattern) {
            next.scale((size * ratio) / cell, (size * ratio) / cell);
            next.fillStyle = pattern;
            next.fillRect(0, 0, canvas.width * 2, canvas.height * 2);
        }

        return next.canvas;
    }

    function finish() {
        if (context && cloth) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(cloth, 0, 0);
        }
    }

    function play() {
        const begin = performance.now();
        const step = canvas.width / Math.ceil(width / size);
        const rows = Math.ceil(canvas.height / step);

        function draw(now: number) {
            const progress = Math.min(1, (now - begin) / duration);

            if (!context || !cloth || progress >= 1) {
                finish();

                return;
            }

            const done = (1 - (1 - progress) ** 1.6) * (rows + FRONT);

            for (let column = 0; column * step < canvas.width; column++) {
                const woven = Math.floor(done - ((column * 5) % FRONT));

                if (woven <= 0) {
                    continue;
                }

                const left = Math.round(column * step);
                const across = Math.round((column + 1) * step) - left;
                const top = Math.max(
                    0,
                    Math.round(canvas.height - woven * step),
                );
                const down = canvas.height - top;

                context.clearRect(left, top, across, down);
                context.drawImage(
                    cloth,
                    left,
                    top,
                    across,
                    down,
                    left,
                    top,
                    across,
                    down,
                );
            }

            frame = requestAnimationFrame(draw);
        }

        frame = requestAnimationFrame(draw);
    }

    function show(image: HTMLImageElement) {
        const first = !cloth;

        picture = image;

        if (!width || !height || !image.complete || !image.naturalWidth) {
            return;
        }

        cancelAnimationFrame(frame);
        cloth = weave(image);

        if (first || still) {
            finish();
        } else {
            play();
        }
    }

    const resize = new ResizeObserver(() => {
        const ratio = Math.min(2, window.devicePixelRatio || 1);

        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        cloth = null;

        if (picture) {
            show(picture);
        }
    });

    resize.observe(canvas);

    return {
        show,
        destroy: () => {
            resize.disconnect();
            cancelAnimationFrame(frame);
        },
    };
}
