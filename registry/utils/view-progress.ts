import { scrollTimeline } from '@/lib/scroll-timeline.js';

type Range = {
    timeline: 'cover' | 'contain' | 'entry';
    start: number;
    end: number;
};

const RANGE =
    /^(cover|contain|entry)\s+(-?[\d.]+)%\s+(?:(?:cover|contain|entry)\s+)?(-?[\d.]+)%$/;

function entryProgress(target: HTMLElement): number {
    const rect = target.getBoundingClientRect();

    return rect.height > 0 ? (window.innerHeight - rect.top) / rect.height : 0;
}

const INSET = /^(-?[\d.]+)%(?:\s+(-?[\d.]+)%)?$/;

function readInset(element: HTMLElement): [number, number] | null {
    const match = INSET.exec(
        getComputedStyle(element)
            .getPropertyValue('--view-progress-inset')
            .trim(),
    );

    if (!match) {
        return null;
    }

    const start = Number(match[1]) / 100;

    return [start, match[2] === undefined ? start : Number(match[2]) / 100];
}

function insetProgress(
    target: HTMLElement,
    [start, end]: [number, number],
): number {
    const rect = target.getBoundingClientRect();
    const bottom = window.innerHeight * (1 - end);
    const span = bottom - window.innerHeight * start + rect.height;

    return span > 0 ? (bottom - rect.top) / span : 0;
}

function readRange(element: HTMLElement): Range {
    if (element.classList.contains('view-track')) {
        const edge = getComputedStyle(element)
            .getPropertyValue('--view-edge')
            .trim();

        return {
            timeline: edge === 'cover' || edge === 'entry' ? edge : 'contain',
            start: 0,
            end: 1,
        };
    }

    const value = getComputedStyle(element)
        .getPropertyValue('--view-progress-range')
        .trim();
    const match = RANGE.exec(value);

    if (!match) {
        return { timeline: 'cover', start: 0, end: 1 };
    }

    return {
        timeline: match[1] as Range['timeline'],
        start: Number(match[2]) / 100,
        end: Number(match[3]) / 100,
    };
}

const TARGETS = '.view-progress, .view-track';

export function viewProgress(root: HTMLElement): () => void {
    const targets = [
        ...(root.matches(TARGETS) ? [root] : []),
        ...root.querySelectorAll<HTMLElement>(TARGETS),
    ];

    const handles = targets.map((target) => {
        const { timeline, start, end } = readRange(target);
        const inset = readInset(target);
        const span = end - start || 1;

        if (target.getBoundingClientRect().top > window.innerHeight) {
            target.style.setProperty('--view-progress', '0');
        }

        return scrollTimeline(target, {
            range: timeline === 'entry' ? 'cover' : timeline,
            onProgress: (cover) => {
                const t = inset
                    ? insetProgress(target, inset)
                    : timeline === 'entry'
                      ? entryProgress(target)
                      : cover;
                const progress = Math.min(1, Math.max(0, (t - start) / span));

                target.style.setProperty('--view-progress', String(progress));
            },
        });
    });

    return () => {
        for (const handle of handles) {
            handle.destroy();
        }

        for (const target of targets) {
            target.style.removeProperty('--view-progress');
        }
    };
}
