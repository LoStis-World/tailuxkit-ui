import { on } from 'svelte/events';

export type ProximityOptions = {
    weight: number;
    near: number;
    radius: number;
};

export function proximity(
    node: HTMLElement,
    { weight, near, radius }: ProximityOptions,
): () => void {
    const letters = [...node.querySelectorAll<HTMLElement>('[data-letter]')];
    let centers: { x: number; y: number }[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let visible = false;
    let touched = false;

    function measure() {
        for (const letter of letters) {
            letter.style.transition = 'none';
            letter.style.width = '';
            letter.style.fontWeight = '';
        }

        const size = parseFloat(getComputedStyle(node).fontSize);
        const widths = letters.map(
            (letter) => letter.getBoundingClientRect().width,
        );

        letters.forEach((letter, i) => {
            letter.style.width = `${widths[i] / size}em`;
        });

        const root = node.getBoundingClientRect();

        centers = letters.map((letter) => {
            const rect = letter.getBoundingClientRect();

            return {
                x: rect.left - root.left + rect.width / 2,
                y: rect.top - root.top + rect.height / 2,
            };
        });

        for (const letter of letters) {
            letter.style.transition = '';
        }

        if (touched) {
            schedule();
        }
    }

    function draw() {
        frame = 0;

        const root = node.getBoundingClientRect();
        const x = pointer ? pointer.x - root.left : -Infinity;
        const y = pointer ? pointer.y - root.top : -Infinity;
        const inside =
            x > -radius &&
            y > -radius &&
            x < root.width + radius &&
            y < root.height + radius;

        if (!inside && !touched) {
            return;
        }

        touched = inside;

        letters.forEach((letter, i) => {
            const distance = Math.hypot(centers[i].x - x, centers[i].y - y);
            const share = Math.max(0, 1 - distance / radius);
            const eased = share * share * (3 - 2 * share);

            letter.style.fontWeight = eased
                ? String(Math.round(weight + (near - weight) * eased))
                : '';
        });
    }

    function schedule() {
        frame ||= requestAnimationFrame(draw);
    }

    const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(measure);
    const offs = [
        on(window, 'pointermove', (event) => {
            if (!visible || event.pointerType === 'touch') {
                return;
            }

            pointer = { x: event.clientX, y: event.clientY };
            schedule();
        }),
        on(document.documentElement, 'pointerleave', () => {
            pointer = null;
            schedule();
        }),
    ];

    io.observe(node);
    resize.observe(node);
    document.fonts.ready.then(measure);

    return () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        resize.disconnect();
        offs.forEach((off) => off());

        for (const letter of letters) {
            letter.style.width = '';
            letter.style.fontWeight = '';
        }
    };
}
