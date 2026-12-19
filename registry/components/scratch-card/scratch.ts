import { on } from 'svelte/events';

export type ScratchOptions = {
    brush: number;
    threshold: number;
    onreveal: () => void;
};

const COLUMNS = 24;
const ROWS = 14;

export function scratch(
    canvas: HTMLCanvasElement,
    { brush, threshold, onreveal }: ScratchOptions,
): () => void {
    const context = canvas.getContext('2d');

    if (!context) {
        return () => {};
    }

    const cleared = new Set<number>();
    let last: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;

    function paint() {
        if (!context) {
            return;
        }

        const ratio = window.devicePixelRatio || 1;
        const style = getComputedStyle(canvas);

        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        cleared.clear();
        context.scale(ratio, ratio);
        context.fillStyle = style.color;
        context.fillRect(0, 0, width, height);
    }

    function clear(x: number, y: number) {
        const reach = brush / 2;

        for (let column = 0; column < COLUMNS; column++) {
            for (let row = 0; row < ROWS; row++) {
                const centerX = ((column + 0.5) / COLUMNS) * width;
                const centerY = ((row + 0.5) / ROWS) * height;

                if (Math.hypot(centerX - x, centerY - y) <= reach) {
                    cleared.add(row * COLUMNS + column);
                }
            }
        }
    }

    function move(event: PointerEvent) {
        if (!last || !context) {
            return;
        }

        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const steps = Math.max(
            1,
            Math.ceil(Math.hypot(x - last.x, y - last.y) / (brush / 4)),
        );

        context.globalCompositeOperation = 'destination-out';
        context.lineWidth = brush;
        context.lineCap = 'round';
        context.beginPath();
        context.moveTo(last.x, last.y);
        context.lineTo(x, y);
        context.stroke();

        for (let i = 1; i <= steps; i++) {
            clear(
                last.x + ((x - last.x) * i) / steps,
                last.y + ((y - last.y) * i) / steps,
            );
        }

        last = { x, y };

        if (cleared.size / (COLUMNS * ROWS) >= threshold) {
            last = null;
            onreveal();
        }
    }

    paint();

    const resize = new ResizeObserver(() => {
        if (canvas.offsetWidth !== width || canvas.offsetHeight !== height) {
            paint();
        }
    });

    resize.observe(canvas);

    const offs = [
        on(canvas, 'pointerdown', (event) => {
            const rect = canvas.getBoundingClientRect();

            canvas.setPointerCapture(event.pointerId);
            last = {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top,
            };
            move(event);
        }),
        on(canvas, 'pointermove', move),
        on(canvas, 'pointerup', () => (last = null)),
        on(canvas, 'pointercancel', () => (last = null)),
    ];

    return () => {
        resize.disconnect();
        offs.forEach((off) => off());
    };
}
