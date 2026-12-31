<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CardDeckProps<T> = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        items: T[];
        card: Snippet<[item: T, index: number]>;
        index?: number;
        label?: string;
        previousLabel?: string;
        nextLabel?: string;
        controls?: boolean;
        onthrow?: (item: T, direction: 'left' | 'right') => void;
    };
</script>

<script lang="ts" generics="T">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { throwable, type ThrowDirection } from './throw.js';

    let {
        ref = $bindable(null),
        items,
        card,
        index = $bindable(0),
        label = 'Cards',
        previousLabel = 'Previous card',
        nextLabel = 'Next card',
        controls = true,
        onthrow,
        class: className,
        ...restProps
    }: CardDeckProps<T> = $props();

    let deck = $state<HTMLElement | null>(null);

    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

    function fly(
        element: HTMLElement,
        direction: ThrowDirection,
        playback: PlaybackDirection,
    ) {
        const style = getComputedStyle(element);
        const away = direction * (element.offsetWidth * 1.3);

        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            element.animate({ opacity: [0, 1] }, 200);

            return;
        }

        const front = {
            translate: playback === 'normal' ? style.translate : '0px 0px',
            rotate: playback === 'normal' ? style.rotate : '0deg',
            scale: '1',
            opacity: 1,
            zIndex: items.length + 1,
        };

        element
            .animate(
                [
                    front,
                    { opacity: 1, offset: 0.5 },
                    {
                        ...front,
                        translate: `${away}px 2rem`,
                        rotate: `${direction * 14}deg`,
                        opacity: 0,
                    },
                ],
                {
                    duration: 420,
                    easing: playback === 'normal' ? 'ease-out' : easing,
                    direction: playback,
                },
            )
            .finished.then(() => {
                if (playback === 'normal') {
                    element.animate({ opacity: ['0', style.opacity] }, 200);
                }
            })
            .catch(() => {});
    }

    function next(direction: ThrowDirection = -1, element?: HTMLElement) {
        const top =
            element ?? (deck?.children[index] as HTMLElement | undefined);

        if (!top || items.length < 2) {
            return;
        }

        const thrown = items[index];

        fly(top, direction, 'normal');
        index = (index + 1) % items.length;
        onthrow?.(thrown, direction < 0 ? 'left' : 'right');
    }

    function previous() {
        index = (index - 1 + items.length) % items.length;

        const top = deck?.children[index] as HTMLElement | undefined;

        if (top && items.length > 1) {
            fly(top, -1, 'reverse');
        }
    }
</script>

<div
    bind:this={ref}
    data-tlxk="card-deck"
    role="group"
    aria-roledescription="card stack"
    aria-label={label}
    {...restProps}
    class={cn('flex w-full max-w-sm flex-col items-center gap-8', className)}
>
    <div bind:this={deck} data-tlxk="card-deck-cards" class="grid w-full pt-8">
        {#each items as item, i (i)}
            {const depth = $derived((i - index + items.length) % items.length)}
            <div
                {@attach depth === 0 &&
                    items.length > 1 &&
                    throwable((direction, element) => next(direction, element))}
                data-tlxk="card-deck-card"
                data-front={depth === 0 ? '' : undefined}
                inert={depth > 0}
                style:--depth={Math.min(depth, 3)}
                style:z-index={items.length - depth}
                class="origin-top touch-pan-y col-start-1 row-start-1 rotate-[var(--drag-turn,0deg)] scale-[calc(1-var(--depth)*0.06)] translate-x-[var(--drag-x,0px)] translate-y-[calc(var(--drag-y,0px)-var(--depth)*0.9rem)] data-drag:cursor-grabbing data-drag:transition-none data-front:cursor-grab data-drag:select-none motion-safe:transition-[translate,rotate,scale,opacity] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] {depth >
                2
                    ? 'opacity-0'
                    : ''}"
            >
                {@render card(item, i)}
            </div>
        {/each}
    </div>
    {#if controls && items.length > 1}
        <div data-tlxk="card-deck-controls" class="flex items-center gap-4">
            <Button
                variant="outline"
                size="icon"
                aria-label={previousLabel}
                onclick={previous}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="rtl:-scale-x-100"
                >
                    <path d="m14 6-6 6 6 6" />
                </svg>
            </Button>
            <p
                aria-live="polite"
                class="min-w-12 text-center text-sm text-muted-foreground tabular-nums"
            >
                {index + 1} / {items.length}
            </p>
            <Button
                variant="outline"
                size="icon"
                aria-label={nextLabel}
                onclick={() => next()}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="rtl:-scale-x-100"
                >
                    <path d="m10 6 6 6-6 6" />
                </svg>
            </Button>
        </div>
    {/if}
</div>
