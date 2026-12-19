import type { Attachment } from 'svelte/attachments';
import { on } from 'svelte/events';

export type ThrowDirection = -1 | 1;

const START = 6;
const SPEED = 0.5;

export function throwable(
    onthrow: (direction: ThrowDirection, card: HTMLElement) => void,
): Attachment<HTMLElement> {
    return (card) => {
        let pointer: number | null = null;
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let lastX = 0;
        let lastTime = 0;
        let speed = 0;

        function place(x: number, y: number) {
            card.style.setProperty('--drag-x', `${x}px`);
            card.style.setProperty('--drag-y', `${y}px`);
            card.style.setProperty('--drag-turn', `${x / 18}deg`);
        }

        function release(event: PointerEvent) {
            if (event.pointerId !== pointer) {
                return;
            }

            const distance = event.clientX - startX;
            const still = event.timeStamp - lastTime > 80;

            pointer = null;

            if (!dragging) {
                return;
            }

            delete card.dataset.drag;

            if (
                event.type === 'pointerup' &&
                (Math.abs(distance) > card.offsetWidth * 0.35 ||
                    (!still &&
                        Math.abs(speed) > SPEED &&
                        Math.sign(speed) === Math.sign(distance)))
            ) {
                onthrow(distance < 0 ? -1 : 1, card);
            }

            place(0, 0);
        }

        const stops = [
            on(card, 'pointerdown', (event) => {
                if (event.button !== 0 || pointer !== null) {
                    return;
                }

                pointer = event.pointerId;
                dragging = false;
                startX = lastX = event.clientX;
                startY = event.clientY;
                lastTime = event.timeStamp;
                speed = 0;
            }),
            on(card, 'pointermove', (event) => {
                if (event.pointerId !== pointer) {
                    return;
                }

                const x = event.clientX - startX;

                if (!dragging) {
                    if (Math.abs(x) < START) {
                        return;
                    }

                    dragging = true;
                    card.dataset.drag = '';
                    card.setPointerCapture(event.pointerId);
                }

                const elapsed = event.timeStamp - lastTime;

                if (elapsed > 0) {
                    speed = (event.clientX - lastX) / elapsed;
                    lastX = event.clientX;
                    lastTime = event.timeStamp;
                }

                place(x, (event.clientY - startY) * 0.4);
            }),
            on(card, 'pointerup', release),
            on(card, 'pointercancel', release),
            on(card, 'dragstart', (event) => event.preventDefault()),
            on(
                card,
                'click',
                (event) => {
                    if (dragging) {
                        dragging = false;
                        event.preventDefault();
                        event.stopPropagation();
                    }
                },
                { capture: true },
            ),
        ];

        return () => stops.forEach((stop) => stop());
    };
}
