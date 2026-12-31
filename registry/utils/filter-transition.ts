import { on } from 'svelte/events';

export type FilterTransitionOptions = {
    duration?: number;
    easing?: string;
};

const PREFIX = 'filter-tile-';

let running: ViewTransition | undefined;
let rootName = '';

function tilesOf(list: HTMLElement): HTMLElement[] {
    return [...list.children].filter(
        (child): child is HTMLElement => child instanceof HTMLElement,
    );
}

export function filterTransition(
    group: HTMLElement,
    list: HTMLElement,
    {
        duration = 600,
        easing = 'cubic-bezier(0.22, 1, 0.36, 1)',
    }: FilterTransitionOptions = {},
): () => void {
    let before = new Map<HTMLElement, string>();
    let height = 0;

    function remember(): void {
        before = new Map(
            tilesOf(list).map((tile) => [tile, getComputedStyle(tile).display]),
        );
        height = list.offsetHeight;
    }

    function run(): void {
        if (
            typeof document.startViewTransition !== 'function' ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const root = document.documentElement;
        const tiles = tilesOf(list);
        const startHeight = height;
        const held = before;

        if (!running) {
            rootName = root.style.viewTransitionName;
        }

        root.style.viewTransitionName = 'none';
        tiles.forEach((tile, i) => {
            tile.style.display = held.get(tile) ?? '';
            tile.style.viewTransitionName = `${PREFIX}${i}`;
        });

        const transition = document.startViewTransition(() => {
            tiles.forEach((tile) => (tile.style.display = ''));

            if (startHeight !== list.offsetHeight) {
                list.animate(
                    {
                        height: [`${startHeight}px`, `${list.offsetHeight}px`],
                        alignContent: ['start', 'start'],
                    },
                    { duration, easing },
                );
            }
        });

        running = transition;
        transition.ready
            .then(() => {
                root.animate(
                    { pointerEvents: ['none', 'none'] },
                    { duration, pseudoElement: '::view-transition' },
                );
                document.getAnimations().forEach((animation) => {
                    const effect = animation.effect as KeyframeEffect;

                    if (effect.pseudoElement?.includes(PREFIX)) {
                        effect.updateTiming({ duration, easing });
                    }
                });
            })
            .catch(() => {});
        transition.finished.finally(() => {
            if (running !== transition) {
                return;
            }

            running = undefined;
            root.style.viewTransitionName = rootName;
            tiles.forEach((tile) => (tile.style.viewTransitionName = ''));
        });
    }

    remember();

    const stopPointer = on(group, 'pointerdown', remember, { capture: true });
    const stopKey = on(group, 'keydown', remember, { capture: true });
    const stopChange = on(group, 'change', run);

    return () => {
        stopPointer();
        stopKey();
        stopChange();
    };
}
