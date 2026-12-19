<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        as = 'div',
        colors = [],
        blur = 60,
        speed = 1,
        play = 'none',
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'section' | 'article' | 'aside';
        colors?: string[];
        blur?: number;
        speed?: number;
        play?: 'none' | 'always' | 'hover' | 'in-view';
        children?: Snippet;
    } = $props();

    let offscreen = $state(false);

    function watchViewport(node: HTMLElement) {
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
    }
</script>

<svelte:element
    this={as}
    bind:this={ref}
    {@attach watchViewport}
    data-tlxk="aurora"
    {...restProps}
    style:--aurora-blur="{blur}px"
    style:--aurora-speed={speed === 1 ? undefined : speed}
    style:--aurora-1={colors[0]}
    style:--aurora-2={colors[1]}
    style:--aurora-3={colors[2]}
    style:--aurora-4={colors[3]}
    style:--aurora-play={play === 'in-view' && offscreen ? 'paused' : undefined}
    class={cn(
        'relative isolate overflow-clip',
        'before:pointer-events-none before:absolute before:inset-[-45%] before:-z-1 before:aurora-layer-a before:will-change-transform',
        'after:pointer-events-none after:absolute after:inset-[-45%] after:-z-1 after:aurora-layer-b after:opacity-80 after:will-change-transform',
        play === 'none' && '[--aurora-play:paused]',
        play === 'hover' &&
            '[--aurora-play:paused] hover:[--aurora-play:running]',
        className,
    )}
>
    {@render children?.()}
</svelte:element>
