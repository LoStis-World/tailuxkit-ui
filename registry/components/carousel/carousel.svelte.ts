import { on } from 'svelte/events';
import { interval } from '@/lib/interval.js';
import type { CarouselAlign } from './context.js';

export type CarouselHandle = {
    prev: () => void;
    next: () => void;
    goto: (index: number) => void;
    destroy: () => void;
};

export type CarouselEngineOptions = {
    loop: boolean;
    autoplay: number;
    align: CarouselAlign;
    reduced: boolean;
    onActive: (index: number) => void;
    onReach: (canPrev: boolean, canNext: boolean) => void;
};

const ANCHOR: Record<CarouselAlign, number> = { start: 0, center: 0.5, end: 1 };

export function carouselEngine(
    track: HTMLElement,
    opts: CarouselEngineOptions,
): CarouselHandle {
    const anchor = ANCHOR[opts.align];
    const behavior: ScrollBehavior = opts.reduced ? 'auto' : 'smooth';

    const kids = () => [...track.children] as HTMLElement[];
    const reals = () =>
        kids().filter((child) => !child.hasAttribute('data-clone'));

    let period = 0;
    let inset = 0;
    let home = 0;
    let pointer = 0;
    let frame = 0;
    let animating = false;
    let settle: ReturnType<typeof setTimeout> | undefined;

    function bounds() {
        const all = kids();
        const first = all.find((child) => !child.hasAttribute('data-clone'));
        const count = all.filter(
            (child) => !child.hasAttribute('data-clone'),
        ).length;

        return { lead: first ? all.indexOf(first) : 0, count };
    }

    function targetFor(child: HTMLElement): number {
        const max = track.scrollWidth - track.clientWidth;
        const left =
            child.offsetLeft -
            inset -
            track.clientWidth * anchor +
            child.offsetWidth * anchor;

        return Math.max(0, Math.min(max, Math.round(left)));
    }

    function measure() {
        const items = reals();
        const style = getComputedStyle(track);
        const before = parseFloat(style.scrollPaddingLeft) || 0;
        const after = parseFloat(style.scrollPaddingRight) || 0;

        inset = before * (1 - anchor) - after * anchor;

        if (items.length === 0) {
            period = home = 0;

            return;
        }

        const all = kids();
        const last = items[items.length - 1];

        home = targetFor(items[0]);

        const mirror = all[all.indexOf(items[0]) - items.length];
        period = mirror
            ? items[0].offsetLeft - mirror.offsetLeft
            : last.offsetLeft + last.offsetWidth - items[0].offsetLeft;
    }

    function cloneOf(el: HTMLElement): HTMLElement {
        const clone = el.cloneNode(true) as HTMLElement;

        clone.setAttribute('data-clone', '');
        clone.setAttribute('aria-hidden', 'true');
        clone.inert = true;

        return clone;
    }

    function setupClones() {
        const items = reals();

        measure();

        if (!opts.loop || items.length < 2) {
            pointer = 0;

            return;
        }

        let setWidth = 0;

        for (const el of items) {
            setWidth += el.offsetWidth;
        }

        const copies =
            Math.max(1, Math.ceil(track.clientWidth / Math.max(setWidth, 1))) +
            2;

        for (let pass = 0; pass < copies; pass++) {
            for (let i = items.length - 1; i >= 0; i--) {
                track.prepend(cloneOf(items[i]));
            }

            for (const el of items) {
                track.append(cloneOf(el));
            }
        }

        measure();
        pointer = bounds().lead;
        track.scrollTo({ left: home, behavior: 'instant' });
    }

    function scrollToChild(next: HTMLElement) {
        animating = true;
        clearTimeout(settle);
        settle = setTimeout(onSettle, 400);
        track.scrollTo({ left: targetFor(next), behavior });
    }

    function jumpToChild(next: HTMLElement) {
        const target = targetFor(next);

        if (Math.abs(track.scrollLeft - target) > 1) {
            track.scrollTo({ left: target, behavior: 'instant' });
        }
    }

    function nearestChild(): number {
        const all = kids();
        const probe = track.scrollLeft + inset + track.clientWidth * anchor;
        let best = 0;
        let bestDistance = Infinity;

        for (let i = 0; i < all.length; i++) {
            const center = all[i].offsetLeft + all[i].offsetWidth * anchor;
            const distance = Math.abs(center - probe);

            if (distance < bestDistance) {
                bestDistance = distance;
                best = i;
            }
        }

        return best;
    }

    function syncPointer() {
        if (animating) {
            return;
        }

        const all = kids();
        const drift = all[pointer]
            ? Math.abs(track.scrollLeft - targetFor(all[pointer]))
            : Infinity;

        if (drift > 4) {
            pointer = nearestChild();
        }
    }

    function recenter() {
        if (!opts.loop || period === 0) {
            return;
        }

        const all = kids();
        const { lead, count } = bounds();

        while (pointer >= lead + count) {
            pointer -= count;
        }

        while (pointer < lead) {
            pointer += count;
        }

        const target = targetFor(all[pointer]);

        if (Math.abs(track.scrollLeft - target) > 1) {
            track.scrollTo({ left: target, behavior: 'instant' });
        }
    }

    function activeReal(near: number): number {
        const { lead, count } = bounds();

        if (count === 0) {
            return 0;
        }

        return (((near - lead) % count) + count) % count;
    }

    function applyOffsets(near: number): void {
        const all = kids();

        for (let i = 0; i < all.length; i++) {
            const offset = i - near;

            all[i].dataset.carouselOffset = String(offset);
            all[i].dataset.carouselSide =
                offset < 0 ? 'prev' : offset > 0 ? 'next' : 'active';
        }
    }

    function step(delta: number) {
        const all = kids();

        if (all.length === 0) {
            return;
        }

        syncPointer();

        if (opts.loop && period > 0) {
            const { lead, count } = bounds();
            const next = pointer + delta;

            if (next >= lead + count) {
                pointer -= count;
                jumpToChild(all[pointer]);
            } else if (next < lead) {
                pointer += count;
                jumpToChild(all[pointer]);
            }

            pointer += delta;
        } else {
            pointer = Math.max(0, Math.min(all.length - 1, pointer + delta));
        }

        scrollToChild(all[pointer]);
        report();
    }

    function goto(index: number) {
        const all = kids();
        const { lead, count } = bounds();

        if (count === 0) {
            return;
        }

        syncPointer();

        if (opts.loop && period > 0) {
            while (pointer >= lead + count) {
                pointer -= count;
            }

            while (pointer < lead) {
                pointer += count;
            }

            let diff = index - (pointer - lead);

            if (diff > count / 2) {
                diff -= count;
            }

            if (diff < -count / 2) {
                diff += count;
            }

            let target = pointer + diff;

            if (target >= lead + count) {
                pointer -= count;
                target -= count;
                jumpToChild(all[pointer]);
            } else if (target < lead) {
                pointer += count;
                target += count;
                jumpToChild(all[pointer]);
            }

            pointer = target;
        } else {
            pointer = Math.max(0, Math.min(count - 1, index));
        }

        scrollToChild(all[pointer]);
        report();
    }

    function report() {
        const near = nearestChild();

        opts.onActive(activeReal(near));
        opts.onReach(
            opts.loop || track.scrollLeft > 2,
            opts.loop ||
                track.scrollLeft < track.scrollWidth - track.clientWidth - 2,
        );
        applyOffsets(near);
    }

    function onSettle() {
        if (
            track.dataset.drag === 'active' ||
            track.dataset.drag === 'gliding'
        ) {
            return;
        }

        const all = kids();
        const expected = all[pointer] ? targetFor(all[pointer]) : 0;

        if (animating && Math.abs(track.scrollLeft - expected) > 2) {
            return;
        }

        clearTimeout(settle);
        animating = false;
        syncPointer();
        recenter();
        report();
    }

    function onScroll() {
        if (!frame) {
            frame = requestAnimationFrame(() => {
                frame = 0;
                report();
            });
        }

        clearTimeout(settle);
        settle = setTimeout(onSettle, 160);
    }

    function onResize() {
        measure();
        recenter();
        report();
    }

    setupClones();

    function deferredSettle(): void {
        queueMicrotask(onSettle);
    }

    const stopScroll = on(track, 'scroll', onScroll, { passive: true });
    const stopScrollEnd = on(track, 'scrollend', onSettle);
    const stopDragEnd = on(track, 'pointerup', deferredSettle);
    const stopDragCancel = on(track, 'pointercancel', deferredSettle);
    const stopResize = on(window, 'resize', onResize, { passive: true });

    let auto: ReturnType<typeof interval> | undefined;

    if (opts.autoplay > 0 && !opts.reduced) {
        auto = interval(() => step(1), opts.autoplay * 1000);
        auto.start();
    }

    const stopEnter = on(track, 'pointerenter', () => auto?.stop());
    const stopLeave = on(track, 'pointerleave', () => auto?.start());
    const stopFocusIn = on(track, 'focusin', () => auto?.stop());
    const stopFocusOut = on(track, 'focusout', () => auto?.start());

    report();

    return {
        prev: () => step(-1),
        next: () => step(1),
        goto,
        destroy() {
            stopScroll();
            stopScrollEnd();
            stopDragEnd();
            stopDragCancel();
            stopResize();
            stopEnter();
            stopLeave();
            stopFocusIn();
            stopFocusOut();
            auto?.stop();
            clearTimeout(settle);

            if (frame) {
                cancelAnimationFrame(frame);
            }

            for (const clone of track.querySelectorAll('[data-clone]')) {
                clone.remove();
            }
        },
    };
}
