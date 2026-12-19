import { on } from 'svelte/events';

export type ScaleOnActiveElement = {
    element: string;
    scaleMultiplier?: number;
};

export type InteractiveCursorOptions = {
    area?: string;
    defaultSize?: number;
    scaleOnActive?: ScaleOnActiveElement[];
    duration?: number;
    easing?: string;
    useDataElementRect?: string[];
    hideNativeCursor?: boolean;
    onChange?: (isActive: boolean, value: ActiveDataValue) => void;
};

export type ActiveDataValue = {
    activeDataName: string;
    activeDataElement: HTMLElement | null;
};

export type InteractiveCursorHandle = {
    readonly isActive: boolean;
    readonly activeDataValue: ActiveDataValue;
    init: () => void;
    destroy: () => void;
};

type CursorState = {
    pointerCoords: { x: number; y: number };
    isActive: boolean;
    isHoveringDataElementRect: boolean;
    activeDataElement: HTMLElement | null;
    activeDataName: string;
    dataElementRect: DOMRect | null;
};

export function cursorAreas(area = ''): HTMLElement[] {
    return [
        ...document.querySelectorAll<HTMLElement>(
            '[data-interactive-cursor-area]',
        ),
    ].filter((node) => node.dataset.interactiveCursorArea === area);
}

export function interactiveCursor(
    cursor: HTMLElement,
    options: InteractiveCursorOptions,
): InteractiveCursorHandle {
    const {
        area,
        defaultSize = 32,
        scaleOnActive = [],
        duration = 500,
        easing = 'linear',
        useDataElementRect = [],
        hideNativeCursor = false,
    } = options;

    const scaleByName: Record<string, number> = {};

    for (const entry of scaleOnActive) {
        scaleByName[entry.element] = entry.scaleMultiplier ?? 3;
    }

    const state = $state<CursorState>({
        pointerCoords: { x: 0, y: 0 },
        isActive: false,
        isHoveringDataElementRect: false,
        activeDataElement: null,
        activeDataName: '',
        dataElementRect: null,
    });

    const notify = () =>
        options.onChange?.(state.isActive, {
            activeDataName: state.activeDataName,
            activeDataElement: state.activeDataElement,
        });

    let currentAnimation: Animation | undefined;
    let rafId: number | undefined;
    let pendingTarget: HTMLElement | null = null;
    const offListeners: Array<() => void> = [];

    const triggerAreas = cursorAreas(area);
    const hiddenCursors = hideNativeCursor
        ? triggerAreas.flatMap((node) => [
              node,
              ...node.querySelectorAll<HTMLElement>(
                  'a, button, label, summary, [data-interactive-cursor]',
              ),
          ])
        : [];
    let entering = false;

    const sentinel = document.createElement('div');
    sentinel.style.cssText =
        'position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none;visibility:hidden;opacity:0;';
    cursor.parentElement?.insertBefore(sentinel, cursor);

    let cbOffsetX = 0;
    let cbOffsetY = 0;

    const updateContainingBlockOffset = () => {
        const r = sentinel.getBoundingClientRect();
        cbOffsetX = r.left;
        cbOffsetY = r.top;
    };
    updateContainingBlockOffset();

    const cursorHalfWidth = cursor.offsetWidth / 2;
    const cursorHalfHeight = cursor.offsetHeight / 2;

    const animateCursor = (target: HTMLElement) => {
        const next = target.closest(
            '[data-interactive-cursor]',
        ) as HTMLElement | null;

        if (next) {
            const nextName = next.getAttribute('data-interactive-cursor') || '';

            if (next !== state.activeDataElement) {
                state.activeDataElement = next;
                state.activeDataName = nextName;
                state.dataElementRect = next.getBoundingClientRect();
                state.isHoveringDataElementRect =
                    nextName !== '' && useDataElementRect.includes(nextName);
                notify();
            }
        } else if (state.activeDataElement !== null) {
            state.activeDataElement = null;
            state.activeDataName = '';
            state.isHoveringDataElementRect = false;
            notify();
        }

        const keyframe = (): Keyframe => {
            if (state.isHoveringDataElementRect && state.dataElementRect) {
                return {
                    width: `${state.dataElementRect.width}px`,
                    height: `${state.dataElementRect.height}px`,
                    transform: `translate3d(${state.dataElementRect.left - cbOffsetX}px, ${state.dataElementRect.top - cbOffsetY}px, 0) scale3d(1,1,1)`,
                };
            }

            const mult = scaleByName[state.activeDataName] ?? 1;

            return {
                width: `${defaultSize}px`,
                height: `${defaultSize}px`,
                transform: `translate3d(${state.pointerCoords.x}px, ${state.pointerCoords.y}px, 0) scale3d(${mult},${mult},1)`,
            };
        };

        currentAnimation = cursor.animate([keyframe()], {
            duration: entering ? 0 : duration,
            easing,
            fill: 'forwards',
        });
        entering = false;
    };

    const startCursorTracking = (event: Event) => {
        const pointer = event as MouseEvent;
        state.pointerCoords = {
            x: pointer.clientX - cursorHalfWidth - cbOffsetX,
            y: pointer.clientY - cursorHalfHeight - cbOffsetY,
        };

        if (!state.isActive) {
            state.isActive = true;
            entering = true;
            notify();
        }

        pendingTarget = pointer.target as HTMLElement;

        if (rafId !== undefined) {
            return;
        }

        rafId = requestAnimationFrame(() => {
            if (pendingTarget) {
                animateCursor(pendingTarget);
            }

            rafId = undefined;
        });
    };

    const stopCursorTracking = () => {
        state.pointerCoords = { x: 0, y: 0 };
        state.isActive = false;
        state.activeDataElement = null;
        state.activeDataName = '';
        state.isHoveringDataElementRect = false;
        notify();

        if (rafId !== undefined) {
            cancelAnimationFrame(rafId);
            rafId = undefined;
        }

        currentAnimation?.cancel();
    };

    const invalidateRect = () => {
        updateContainingBlockOffset();

        if (state.activeDataElement) {
            state.dataElementRect =
                state.activeDataElement.getBoundingClientRect();
        }
    };

    return {
        get isActive() {
            return state.isActive;
        },
        get activeDataValue() {
            return {
                activeDataName: state.activeDataName,
                activeDataElement: state.activeDataElement,
            };
        },
        init() {
            for (const area of triggerAreas) {
                offListeners.push(
                    on(area, 'mousemove', startCursorTracking, {
                        passive: true,
                    }),
                    on(area, 'mouseleave', stopCursorTracking),
                );
            }

            for (const node of hiddenCursors) {
                node.style.cursor = 'none';
            }

            offListeners.push(
                on(window, 'resize', invalidateRect, { passive: true }),
                on(window, 'scroll', invalidateRect, {
                    passive: true,
                    capture: true,
                }),
            );
        },
        destroy() {
            for (const off of offListeners) {
                off();
            }

            offListeners.length = 0;
            sentinel.remove();

            for (const node of hiddenCursors) {
                node.style.cursor = '';
            }

            stopCursorTracking();
        },
    };
}
