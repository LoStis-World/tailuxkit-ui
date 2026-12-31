<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type WheelPlay = 'always' | 'hover' | 'in-view';
    export type WheelDirection = 'cw' | 'ccw';

    export type WheelProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        cardCount?: number;
        width?: string;
        speed?: number;
        offset?: number;
        direction?: WheelDirection;
        play?: WheelPlay;
        pauseOnHover?: boolean;
        pauseButton?: boolean;
        pauseLabel?: string;
        label?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { setWheelContext } from './context.js';

    let {
        ref = $bindable(null),
        cardCount,
        width = '9rem',
        speed = 40,
        offset = 0,
        direction = 'cw',
        play = 'always',
        pauseOnHover = false,
        pauseButton = false,
        pauseLabel = 'Pause animation',
        label,
        class: className,
        children,
        ...restProps
    }: WheelProps = $props();

    let claimed = 0;
    let offscreen = $state(false);

    setWheelContext({
        claimIndex: () => claimed++,
    });

    const siblingFallback: Attachment<HTMLElement> = (node) => {
        if (cardCount || CSS.supports('order', 'sibling-index()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/sibling-index.js').then(({ siblingIndex }) => {
            if (!cancelled) {
                stop = siblingIndex(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    };

    const watchViewport: Attachment<HTMLElement> = (node) => {
        if (play !== 'in-view') {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/observer.js').then(({ observer }) => {
            if (cancelled) {
                return;
            }

            stop = observer({
                elements: node,
                once: false,
                callback: (_target, isIntersecting) => {
                    offscreen = !isIntersecting;
                },
            });
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    };
</script>

<div
    bind:this={ref}
    {@attach watchViewport}
    data-tlxk="wheel"
    role={label ? 'group' : undefined}
    aria-label={label}
    style:--wheel-card-w={width}
    style:--wheel-count={cardCount}
    style:--wheel-speed="{speed}s"
    style:--wheel-offset={offset === 0 ? undefined : `${offset}deg`}
    style:--wheel-direction={direction === 'ccw' ? 'reverse' : undefined}
    style:--wheel-play={play === 'in-view' && offscreen ? 'paused' : undefined}
    {...restProps}
    class={cn(
        'relative grid aspect-square w-full place-items-center overflow-clip @container-[size] has-[[data-wheel-pause]:checked]:[--wheel-play:paused]!',
        play === 'hover' &&
            '[--wheel-play:paused] hover:[--wheel-play:running]',
        pauseOnHover && play !== 'hover' && 'hover:[--wheel-play:paused]',
        className,
    )}
>
    <div
        {@attach siblingFallback}
        data-tlxk="wheel-track"
        class="grid grid-cols-(--wheel-cw) place-content-center [--wheel-cw:min(var(--wheel-card-w,9rem),28cqmin)] [--wheel-r:calc(50cqmin-var(--wheel-cw)/3)] rotate-[var(--wheel-offset,0deg)]"
    >
        {@render children()}
    </div>
    {#if pauseButton}
        <label
            class="absolute right-2 bottom-2 z-20 grid size-8 cursor-pointer place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:hidden [&_svg]:size-4"
        >
            <input
                type="checkbox"
                data-wheel-pause
                aria-label={pauseLabel}
                class="peer sr-only"
            />
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                class="peer-checked:hidden"
            >
                <path
                    d="M8 5v14M16 5v14"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                />
            </svg>
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                class="hidden peer-checked:block"
            >
                <path
                    d="M8 5.5v13l10.5-6.5z"
                    fill="currentColor"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                />
            </svg>
        </label>
    {/if}
</div>
