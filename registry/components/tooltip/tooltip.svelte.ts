import { on } from 'svelte/events';
import type { TooltipSide } from './tooltip.svelte';

/**
 * Hover and focus handling for browsers without interest invokers
 * (`interestfor`). Shows the bubble after `delay` on pointer enter and at once
 * on focus, hides it on pointer leave, blur and Escape. With `interactive`
 * the pointer and focus can move into the bubble without closing it.
 *
 * Lazily imported by the component only when the trigger has no
 * `interestForElement`.
 */
export function interestFallback(
    bubble: HTMLElement,
    trigger: HTMLElement,
    delay: number,
    interactive = false,
): () => void {
    let openTimer: ReturnType<typeof setTimeout> | undefined;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;

    function show(): void {
        clearTimeout(closeTimer);

        if (!bubble.matches(':popover-open')) {
            bubble.showPopover();
        }
    }

    function open(): void {
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        openTimer = setTimeout(show, delay);
    }

    function close(): void {
        clearTimeout(openTimer);
        clearTimeout(closeTimer);

        if (bubble.matches(':popover-open')) {
            bubble.hidePopover();
        }
    }

    function leave(): void {
        if (!interactive) {
            close();

            return;
        }

        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        closeTimer = setTimeout(close, 300);
    }

    function blur(event: FocusEvent): void {
        const next = event.relatedTarget as Node | null;

        if (
            interactive &&
            next &&
            (bubble.contains(next) || trigger.contains(next))
        ) {
            return;
        }

        close();
    }

    function escape(event: KeyboardEvent): void {
        if (event.key !== 'Escape') {
            return;
        }

        if (bubble.contains(document.activeElement)) {
            trigger.focus();
        }

        close();
    }

    const listeners = [
        on(trigger, 'pointerenter', open),
        on(trigger, 'pointerleave', leave),
        on(trigger, 'focusin', show),
        on(trigger, 'focusout', blur),
        on(trigger, 'keydown', escape),
    ];

    if (interactive) {
        listeners.push(
            on(bubble, 'pointerenter', show),
            on(bubble, 'pointerleave', leave),
            on(bubble, 'focusout', blur),
            on(bubble, 'keydown', escape),
        );
    }

    return () => {
        for (const off of listeners) {
            off();
        }

        clearTimeout(openTimer);
        clearTimeout(closeTimer);
    };
}

/**
 * Position fallback for browsers without CSS anchor positioning (Firefox for
 * now). Pins the bubble next to the trigger with `position: fixed`, clamped to
 * the viewport, and keeps it there on scroll and resize.
 *
 * Lazily imported by the component only when `anchor-name` is unsupported.
 */
export function positionFallback(
    bubble: HTMLElement,
    trigger: HTMLElement,
    side: TooltipSide,
    offset: string,
): () => void {
    const gap = Number.parseFloat(offset) * 16 || 8;

    function place(): void {
        if (!bubble.matches(':popover-open')) {
            return;
        }

        const t = trigger.getBoundingClientRect();
        const b = bubble.getBoundingClientRect();
        const pad = 8;

        let top: number;
        let left: number;

        if (side === 'top' || side === 'bottom') {
            left = t.left + t.width / 2 - b.width / 2;
            top = side === 'top' ? t.top - b.height - gap : t.bottom + gap;
        } else {
            top = t.top + t.height / 2 - b.height / 2;
            left = side === 'left' ? t.left - b.width - gap : t.right + gap;
        }

        left = Math.max(pad, Math.min(left, window.innerWidth - b.width - pad));
        top = Math.max(pad, Math.min(top, window.innerHeight - b.height - pad));

        bubble.style.position = 'fixed';
        bubble.style.margin = '0';
        bubble.style.top = `${top}px`;
        bubble.style.left = `${left}px`;
    }

    const offToggle = on(bubble, 'toggle', place);
    const offScroll = on(window, 'scroll', place, {
        passive: true,
        capture: true,
    });
    const offResize = on(window, 'resize', place);

    place();

    return () => {
        offToggle();
        offScroll();
        offResize();
    };
}
