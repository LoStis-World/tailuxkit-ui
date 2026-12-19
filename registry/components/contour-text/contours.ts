import { on } from 'svelte/events';
import { drawWords } from '@/lib/canvas-text.js';
import { observer } from '@/lib/observer.js';

export type ContourOptions = {
    levels: number;
    lift: number;
};

const cross = new Float64Array(8);

function terrain(x: number, y: number): number {
    return (
        0.5 +
        0.24 * Math.sin(x * 1.1 + Math.sin(y * 0.8) * 1.4) +
        0.17 * Math.sin(y * 1.7 - x * 0.6 + 1.3) +
        0.09 * Math.sin(x * 2.9 + y * 2.3 + 4)
    );
}

function line(path: Path2D, from: number, to: number, cell: number) {
    path.moveTo(cross[from] * cell, cross[from + 1] * cell);
    path.lineTo(cross[to] * cell, cross[to + 1] * cell);
}

function contourLines(
    field: Float32Array,
    columns: number,
    rows: number,
    cell: number,
    levels: number,
): { fine: Path2D; bold: Path2D } {
    const fine = new Path2D();
    const bold = new Path2D();

    for (let row = 0; row < rows - 1; row++) {
        for (let column = 0; column < columns - 1; column++) {
            const at = row * columns + column;
            const a = field[at];
            const b = field[at + 1];
            const c = field[at + columns + 1];
            const d = field[at + columns];
            const first = Math.ceil(Math.min(a, b, c, d) * levels - 0.5);
            const last = Math.floor(Math.max(a, b, c, d) * levels - 0.5);

            for (let level = first; level <= last; level++) {
                const value = (level + 0.5) / levels;
                const path = level % 5 === 0 ? bold : fine;
                let count = 0;

                if (a < value !== b < value) {
                    cross[count++] = column + (value - a) / (b - a);
                    cross[count++] = row;
                }

                if (b < value !== c < value) {
                    cross[count++] = column + 1;
                    cross[count++] = row + (value - b) / (c - b);
                }

                if (d < value !== c < value) {
                    cross[count++] = column + (value - d) / (c - d);
                    cross[count++] = row + 1;
                }

                if (a < value !== d < value) {
                    cross[count++] = column;
                    cross[count++] = row + (value - a) / (d - a);
                }

                if (count === 4) {
                    line(path, 0, 2, cell);
                } else if (count === 8) {
                    const joined = (a + b + c + d) / 4 < value === a < value;

                    line(path, 0, joined ? 2 : 6, cell);
                    line(path, joined ? 4 : 2, joined ? 6 : 4, cell);
                }
            }
        }
    }

    return { fine, bold };
}

function distances(
    ink: Uint8ClampedArray,
    columns: number,
    rows: number,
): Float32Array {
    const far = new Float32Array(columns * rows);

    for (let i = 0; i < far.length; i++) {
        far[i] = ink[i * 4 + 3] > 40 ? 1 - ink[i * 4 + 3] / 255 : 1e6;
    }

    function pull(at: number, other: number, step: number) {
        far[at] = Math.min(far[at], far[other] + step);
    }

    for (const way of [1, -1]) {
        for (let n = 0; n < far.length; n++) {
            const at = way === 1 ? n : far.length - 1 - n;
            const column = at % columns;
            const row = (at - column) / columns;
            const before = way === 1 ? column > 0 : column < columns - 1;
            const after = way === 1 ? column < columns - 1 : column > 0;
            const above = way === 1 ? row > 0 : row < rows - 1;

            if (before) {
                pull(at, at - way, 1);
            }

            if (above) {
                pull(at, at - way * columns, 1);

                if (before) {
                    pull(at, at - way * (columns + 1), Math.SQRT2);
                }

                if (after) {
                    pull(at, at - way * (columns - 1), Math.SQRT2);
                }
            }
        }
    }

    return far;
}

function soften(field: Float32Array, columns: number, rows: number) {
    const before = field.slice();

    for (let row = 1; row < rows - 1; row++) {
        for (let column = 1; column < columns - 1; column++) {
            const at = row * columns + column;

            field[at] =
                before[at] / 4 +
                (before[at - 1] +
                    before[at + 1] +
                    before[at - columns] +
                    before[at + columns]) /
                    8 +
                (before[at - columns - 1] +
                    before[at - columns + 1] +
                    before[at + columns - 1] +
                    before[at + columns + 1]) /
                    16;
        }
    }
}

export function contours(
    root: HTMLElement,
    label: HTMLElement,
    canvas: HTMLCanvasElement,
    { levels, lift }: ContourOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (!context || matchMedia('(forced-colors: active)').matches) {
        return () => {};
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hill = { x: 0, y: 0, height: 0 };
    let cell = 6;
    let columns = 0;
    let rows = 0;
    let width = 0;
    let height = 0;
    let shore = new Float32Array();
    let land = new Float32Array();
    let field = new Float32Array();
    let grown = still ? 1 : 0;
    let rising = false;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    function build() {
        if (!context || !canvas.offsetWidth) {
            return;
        }

        const ratio = Math.min(2, window.devicePixelRatio || 1);
        const size = Number.parseFloat(getComputedStyle(label).fontSize);

        cell = Math.min(6, Math.max(3, size / 16));
        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.scale(ratio, ratio);
        columns = Math.ceil(width / cell) + 1;
        rows = Math.ceil(height / cell) + 1;

        const sample = document.createElement('canvas');

        sample.width = columns;
        sample.height = rows;

        const ink = sample.getContext('2d', { willReadFrequently: true });

        if (!ink) {
            return;
        }

        const { left, top } = canvas.getBoundingClientRect();

        ink.scale(1 / cell, 1 / cell);
        drawWords(ink, label, left - cell / 2, top - cell / 2);
        shore = distances(
            ink.getImageData(0, 0, columns, rows).data,
            columns,
            rows,
        ).map((distance) => (distance * cell) / (size * 0.42));
        land = shore.map((_, at) =>
            terrain(
                ((at % columns) * cell) / 170,
                (Math.floor(at / columns) * cell) / 170,
            ),
        );
        soften(shore, columns, rows);
        soften(shore, columns, rows);
        field = new Float32Array(shore.length);
        draw();
    }

    function draw() {
        if (!context || !field.length) {
            return;
        }

        const spread = 2 * (Math.min(width, height) * 0.28) ** 2;

        for (let at = 0; at < field.length; at++) {
            const near = Math.exp(-shore[at] / Math.max(0.05, grown));
            let ground = land[at] * 0.85 * grown;

            if (hill.height > 0.002) {
                const x = (at % columns) * cell - hill.x;
                const y = Math.floor(at / columns) * cell - hill.y;

                ground += hill.height * Math.exp(-(x * x + y * y) / spread);
            }

            field[at] = near + ground * (1 - near);
        }

        const { fine, bold } = contourLines(field, columns, rows, cell, levels);

        context.clearRect(0, 0, width, height);
        context.strokeStyle = getComputedStyle(canvas).color;
        context.lineCap = 'round';
        context.globalAlpha = 0.6 * grown;
        context.lineWidth = 1;
        context.stroke(fine);
        context.globalAlpha = grown;
        context.lineWidth = 1.4;
        context.stroke(bold);
    }

    function tick() {
        const target = pointer ? lift : 0;

        if (rising) {
            grown = Math.min(1, grown + (1.02 - grown) * 0.045);
            rising = grown < 1;
        }

        if (pointer) {
            hill.x += (pointer.x - hill.x) * 0.12;
            hill.y += (pointer.y - hill.y) * 0.12;
        }

        hill.height += (target - hill.height) * 0.08;
        draw();

        const settled =
            Math.abs(target - hill.height) < 0.002 &&
            (!pointer ||
                Math.hypot(pointer.x - hill.x, pointer.y - hill.y) < 0.5);

        frame = rising || !settled ? requestAnimationFrame(tick) : 0;
    }

    function move(event: PointerEvent) {
        const { left, top } = canvas.getBoundingClientRect();

        pointer = { x: event.clientX - left, y: event.clientY - top };

        if (hill.height < 0.01) {
            Object.assign(hill, pointer);
        }

        frame ||= requestAnimationFrame(tick);
    }

    function leave() {
        pointer = null;
        frame ||= requestAnimationFrame(tick);
    }

    const resize = new ResizeObserver(build);

    resize.observe(canvas);
    resize.observe(label);

    const offs = [
        on(canvas, 'transitionend', draw),
        on(document.fonts, 'loadingdone', build),
    ];

    if (!still) {
        const seen = observer({
            elements: canvas,
            options: { threshold: 0.2 },
            callback: (_, visible) => {
                if (visible) {
                    rising = true;
                    frame ||= requestAnimationFrame(tick);
                }
            },
        });

        offs.push(
            () => seen?.(),
            on(root, 'pointerdown', move),
            on(root, 'pointermove', move),
            on(root, 'pointerleave', leave),
            on(root, 'pointercancel', leave),
        );
    }

    return () => {
        resize.disconnect();
        offs.forEach((off) => off());
        cancelAnimationFrame(frame);
    };
}
