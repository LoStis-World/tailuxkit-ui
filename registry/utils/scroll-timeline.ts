export type ScrollTimelineRange = 'contain' | 'cover';

export type ScrollTimelineSettings = {
    onProgress?: (t: number) => void;
    onStep?: (index: number, previous: number) => void;
    steps?: number;
    range?: ScrollTimelineRange;
    reducedMotion?: 'end' | 'run';
    root?: Element | null;
};

export type ScrollTimelineHandle = {
    update: (settings: Partial<ScrollTimelineSettings>) => void;
    destroy: () => void;
};

type Entry = {
    target: Element;
    watch: Element;
    root: Element | null;
    onProgress?: (t: number) => void;
    onStep?: (index: number, previous: number) => void;
    steps: number;
    range: ScrollTimelineRange;
    visible: boolean;
    progress: number;
    step: number;
};

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

const entries = new Set<Entry>();
let io: IntersectionObserver | undefined;
let frame = 0;

function measure(entry: Entry): number {
    if (entry.root) {
        const max = entry.root.scrollHeight - entry.root.clientHeight;

        return max > 0 ? clamp01(entry.root.scrollTop / max) : 0;
    }

    const rect = entry.target.getBoundingClientRect();
    const viewport =
        window.innerHeight || document.documentElement.clientHeight;

    if (entry.range === 'contain' && rect.height > viewport) {
        return clamp01(-rect.top / (rect.height - viewport));
    }

    return clamp01((viewport - rect.top) / (viewport + rect.height));
}

function tick(): void {
    frame = 0;
    let active = false;

    for (const entry of entries) {
        if (!entry.visible) {
            continue;
        }

        active = true;
        const t = measure(entry);

        if (t !== entry.progress) {
            entry.progress = t;
            entry.onProgress?.(t);
        }

        if (entry.steps > 1) {
            const index = Math.min(
                entry.steps - 1,
                Math.max(0, Math.floor(t * entry.steps)),
            );

            if (index !== entry.step) {
                const previous = entry.step;
                entry.step = index;
                entry.onStep?.(index, previous);
            }
        }
    }

    if (active) {
        frame = requestAnimationFrame(tick);
    }
}

function schedule(): void {
    if (frame) {
        return;
    }

    for (const entry of entries) {
        if (entry.visible) {
            frame = requestAnimationFrame(tick);

            return;
        }
    }
}

function handleIntersect(records: IntersectionObserverEntry[]): void {
    for (const record of records) {
        for (const entry of entries) {
            if (entry.watch === record.target) {
                entry.visible = record.isIntersecting;
            }
        }
    }

    schedule();
}

function teardown(): void {
    if (entries.size > 0) {
        return;
    }

    io?.disconnect();
    io = undefined;

    if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
    }
}

export function scrollTimeline(
    target: Element,
    settings: ScrollTimelineSettings = {},
): ScrollTimelineHandle {
    if (typeof window === 'undefined') {
        return { update: () => {}, destroy: () => {} };
    }

    const root = settings.root ?? null;

    const entry: Entry = {
        target,
        root,
        watch: root ?? target,
        onProgress: settings.onProgress,
        onStep: settings.onStep,
        steps: settings.steps ?? 1,
        range: settings.range ?? 'contain',
        visible: false,
        progress: -1,
        step: -1,
    };

    const reduce =
        settings.reducedMotion !== 'run' &&
        typeof matchMedia === 'function' &&
        matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
        entry.onProgress?.(1);

        if (entry.steps > 1) {
            entry.onStep?.(entry.steps - 1, -1);
        }

        return {
            update: (next) => Object.assign(entry, next),
            destroy: () => {},
        };
    }

    entries.add(entry);

    io ??= new IntersectionObserver(handleIntersect, {
        rootMargin: '0px',
        threshold: 0,
    });
    io.observe(entry.watch);

    return {
        update: (next) => {
            Object.assign(entry, next);

            if (next.steps !== undefined) {
                entry.step = -1;
            }

            if (next.range !== undefined) {
                entry.progress = -1;
            }

            schedule();
        },
        destroy: () => {
            io?.unobserve(entry.watch);
            entries.delete(entry);
            teardown();
        },
    };
}
