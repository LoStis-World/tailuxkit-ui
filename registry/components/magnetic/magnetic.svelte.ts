import type { Attachment } from 'svelte/attachments';
import { on } from 'svelte/events';
import { Spring } from 'svelte/motion';
import { SvelteSet } from 'svelte/reactivity';
import { observer } from '@/lib/observer.js';
import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';

export type MagneticOptions = {
    radius?: number;
    strength?: number;
};

type MagneticEntry = {
    element: HTMLElement;
    radius: number;
    strength: number;
    offset: Spring<{ x: number; y: number }>;
    reduced: ReturnType<typeof useReducedMotion>;
    visible: boolean;
};

const entries = new SvelteSet<MagneticEntry>();
let pointerX = 0;
let pointerY = 0;
let frame = 0;
let stopPointer: (() => void) | undefined;

function pull(entry: MagneticEntry): void {
    if (entry.reduced.current) {
        return;
    }

    const { x: ox, y: oy } = entry.offset.current;
    const rect = entry.element.getBoundingClientRect();
    const left = rect.left - ox;
    const right = rect.right - ox;
    const top = rect.top - oy;
    const bottom = rect.bottom - oy;

    const gapX = Math.max(left - pointerX, 0, pointerX - right);
    const gapY = Math.max(top - pointerY, 0, pointerY - bottom);
    const gap = Math.hypot(gapX, gapY);

    if (gap < entry.radius) {
        const strength = entry.strength * (1 - gap / entry.radius);
        entry.offset.target = {
            x: (pointerX - (left + right) / 2) * strength,
            y: (pointerY - (top + bottom) / 2) * strength,
        };
    } else if (entry.offset.target.x || entry.offset.target.y) {
        entry.offset.target = { x: 0, y: 0 };
    }
}

function tick(): void {
    frame = 0;

    for (const entry of entries) {
        if (entry.visible) {
            pull(entry);
        }
    }
}

function schedule(): void {
    if (!frame) {
        frame = requestAnimationFrame(tick);
    }
}

function onMove(event: PointerEvent): void {
    if (!event.isTrusted) {
        return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    schedule();
}

function teardown(): void {
    if (entries.size > 0) {
        return;
    }

    stopPointer?.();
    stopPointer = undefined;

    if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
    }
}

export function magnetic(
    options: MagneticOptions = {},
): Attachment<HTMLElement> {
    return (element) => {
        const { radius = 130, strength = 0.5 } = options;
        const offset = new Spring(
            { x: 0, y: 0 },
            { stiffness: 0.16, damping: 0.72 },
        );

        const inlineTransition = element.style.transition;

        const entry: MagneticEntry = {
            element,
            radius,
            strength,
            offset,
            reduced: useReducedMotion(),
            visible: false,
        };

        $effect(() => {
            const { x, y } = offset.current;
            element.style.translate = `${x}px ${y}px`;
            element.style.willChange = x !== 0 || y !== 0 ? 'transform' : '';
        });

        const stopObserving = observer({
            elements: element,
            once: false,
            callback: (_target, isIntersecting) => {
                entry.visible = isIntersecting;
                element.style.transition = inlineTransition;

                if (isIntersecting) {
                    element.style.transition = `${getComputedStyle(element).transition}, translate 0s`;
                } else {
                    offset.target = { x: 0, y: 0 };
                }
            },
        });

        entries.add(entry);
        stopPointer ??= on(window, 'pointermove', onMove, { passive: true });
        pull(entry);

        return () => {
            entries.delete(entry);
            element.style.transition = inlineTransition;
            stopObserving?.();
            teardown();
        };
    };
}
