import { on } from 'svelte/events';

export type DragScrollOptions = {
    axis?: 'x' | 'y';
};

const THRESHOLD = 3;
const THROW = 220;
const GLIDE = 650;

export function dragScroll(
    element: HTMLElement,
    options: DragScrollOptions = {},
): () => void {
    const axis = options.axis ?? 'x';
    let dragging = false;
    let moved = false;
    let startClient = 0;
    let startScroll = 0;
    let lastClient = 0;
    let lastTime = 0;
    let velocity = 0;
    let frame = 0;

    function clientOf(event: PointerEvent): number {
        return axis === 'x' ? event.clientX : event.clientY;
    }

    function scrollOf(): number {
        return axis === 'x' ? element.scrollLeft : element.scrollTop;
    }

    function setScroll(value: number): void {
        if (axis === 'x') {
            element.scrollLeft = value;
        } else {
            element.scrollTop = value;
        }
    }

    function release(): void {
        cancelAnimationFrame(frame);
        frame = 0;
        element.dataset.drag = 'idle';
        element.style.scrollSnapType = '';
        element.style.scrollBehavior = '';
    }

    function restingPoint(from: number): number {
        element.style.scrollSnapType = '';

        if (getComputedStyle(element).scrollSnapType !== 'none') {
            element.style.scrollSnapType = `${axis} mandatory`;
        }

        setScroll(from - velocity * THROW);

        const target = scrollOf();

        element.style.scrollSnapType = 'none';
        setScroll(from);

        return target;
    }

    function glide(): void {
        const from = scrollOf();
        const distance = restingPoint(from) - from;

        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setScroll(from + distance);
            release();

            return;
        }

        const start = performance.now();

        element.dataset.drag = 'gliding';

        function tick(now: number): void {
            const progress = Math.min(1, Math.max(0, now - start) / GLIDE);

            setScroll(from + distance * (1 - Math.pow(1 - progress, 4)));

            if (progress < 1) {
                frame = requestAnimationFrame(tick);
            } else {
                release();
            }
        }

        frame = requestAnimationFrame(tick);
    }

    function stopGlide(): void {
        if (frame) {
            release();
        }
    }

    function onPointerDown(event: PointerEvent): void {
        if (event.pointerType !== 'mouse' || event.button !== 0) {
            return;
        }

        dragging = true;
        moved = false;
        velocity = 0;
        startClient = lastClient = clientOf(event);
        lastTime = event.timeStamp;
        startScroll = scrollOf();
        element.dataset.drag = 'active';
        element.style.scrollSnapType = 'none';
        element.style.scrollBehavior = 'auto';
    }

    function onPointerMove(event: PointerEvent): void {
        if (!dragging) {
            return;
        }

        const client = clientOf(event);
        const delta = client - startClient;

        if (!moved && Math.abs(delta) <= THRESHOLD) {
            return;
        }

        if (!moved) {
            moved = true;
            element.setPointerCapture(event.pointerId);
        }

        const elapsed = event.timeStamp - lastTime;

        if (elapsed > 0) {
            velocity = velocity * 0.4 + ((client - lastClient) / elapsed) * 0.6;
            lastClient = client;
            lastTime = event.timeStamp;
        }

        setScroll(startScroll - delta);
    }

    function endDrag(event: PointerEvent): void {
        if (!dragging) {
            return;
        }

        dragging = false;

        if (!moved) {
            release();

            return;
        }

        if (event.timeStamp - lastTime > 80) {
            velocity = 0;
        }

        glide();
    }

    function onClickCapture(event: MouseEvent): void {
        if (!moved) {
            return;
        }

        moved = false;
        event.preventDefault();
        event.stopPropagation();
    }

    function onDragStart(event: DragEvent): void {
        if (dragging) {
            event.preventDefault();
        }
    }

    element.dataset.drag = 'idle';

    const stops = [
        on(window, 'pointerdown', stopGlide, { capture: true }),
        on(window, 'keydown', stopGlide, { capture: true }),
        on(element, 'wheel', stopGlide, { passive: true }),
        on(element, 'pointerdown', onPointerDown),
        on(element, 'pointermove', onPointerMove),
        on(window, 'pointerup', endDrag),
        on(window, 'pointercancel', endDrag),
        on(element, 'dragstart', onDragStart),
        on(element, 'click', onClickCapture, { capture: true }),
    ];

    return () => {
        stops.forEach((stop) => stop());
        release();
        delete element.dataset.drag;
    };
}
