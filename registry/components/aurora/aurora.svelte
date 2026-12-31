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
        'before:pointer-events-none before:absolute before:inset-[-45%] before:-z-1 before:aurora-layer-a before:bg-[radial-gradient(ellipse_70%_60%_at_20%_25%,var(--aurora-1,oklch(0.72_0.16_35)),transparent),radial-gradient(ellipse_60%_65%_at_78%_18%,var(--aurora-2,oklch(0.68_0.17_330)),transparent),radial-gradient(ellipse_75%_65%_at_65%_82%,var(--aurora-3,oklch(0.7_0.14_265)),transparent),radial-gradient(ellipse_62%_60%_at_26%_84%,var(--aurora-4,oklch(0.76_0.12_205)),transparent)] before:blur-(--aurora-blur) before:will-change-transform',
        'after:pointer-events-none after:absolute after:inset-[-45%] after:-z-1 after:aurora-layer-b after:bg-[radial-gradient(ellipse_66%_70%_at_72%_38%,var(--aurora-2,oklch(0.68_0.17_330)),transparent),radial-gradient(ellipse_70%_60%_at_20%_55%,var(--aurora-4,oklch(0.76_0.12_205)),transparent),radial-gradient(ellipse_60%_66%_at_55%_10%,var(--aurora-1,oklch(0.72_0.16_35)),transparent),radial-gradient(ellipse_64%_60%_at_46%_94%,var(--aurora-3,oklch(0.7_0.14_265)),transparent)] after:blur-(--aurora-blur) after:opacity-80 after:will-change-transform',
        play === 'none' && '[--aurora-play:paused]',
        play === 'hover' &&
            '[--aurora-play:paused] hover:[--aurora-play:running]',
        className,
    )}
>
    {@render children?.()}
</svelte:element>
