import { on } from 'svelte/events';

export type DragScrollOptions = {
    axis?: 'x' | 'y';
};

export function dragScroll(
    element: HTMLElement,
    options: DragScrollOptions = {},
): () => void {
    const axis = options.axis ?? 'x';
    let dragging = false;
    let moved = false;
    let startClient = 0;
    let startScroll = 0;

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

    function onPointerDown(event: PointerEvent): void {
        if (event.pointerType !== 'mouse' || event.button !== 0) {
            return;
        }

        dragging = true;
        moved = false;
        startClient = clientOf(event);
        startScroll = scrollOf();
        element.setPointerCapture(event.pointerId);
        element.dataset.drag = 'active';
        element.style.scrollSnapType = 'none';
        element.style.scrollBehavior = 'auto';
    }

    function onPointerMove(event: PointerEvent): void {
        if (!dragging) {
            return;
        }

        const delta = clientOf(event) - startClient;

        if (Math.abs(delta) > 3) {
            moved = true;
        }

        setScroll(startScroll - delta);
    }

    function endDrag(): void {
        if (!dragging) {
            return;
        }

        dragging = false;
        element.dataset.drag = 'idle';
        element.style.scrollSnapType = '';
        element.style.scrollBehavior = '';
    }

    function onClickCapture(event: MouseEvent): void {
        if (!moved) {
            return;
        }

        moved = false;
        event.preventDefault();
        event.stopPropagation();
    }

    element.dataset.drag = 'idle';

    const stopDown = on(element, 'pointerdown', onPointerDown);
    const stopMove = on(element, 'pointermove', onPointerMove);
    const stopUp = on(element, 'pointerup', endDrag);
    const stopCancel = on(element, 'pointercancel', endDrag);
    const stopClick = on(element, 'click', onClickCapture, { capture: true });

    return () => {
        stopDown();
        stopMove();
        stopUp();
        stopCancel();
        stopClick();
        delete element.dataset.drag;
    };
}
