<script module lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export type { ParallaxContext } from './context.js';
</script>

<script lang="ts">
    import { onMount } from 'svelte';
    import { useMousePosition } from '@/hooks/use-mouse-position.svelte.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import { setParallaxContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        mode = 'scroll',
        range = 120,
        fallback = true,
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'section' | 'article' | 'ul' | 'ol';
        mode?: 'scroll' | 'mouse';
        range?: number;
        fallback?: boolean;
        children: Snippet;
    } = $props();

    const reduced = useReducedMotion();
    const mouse = useMousePosition();

    setParallaxContext({
        get mode() {
            return mode;
        },
        get range() {
            return range;
        },
        get pointer() {
            if (mode !== 'mouse' || reduced.current) {
                return null;
            }

            return { x: mouse.fractionX, y: mouse.fractionY };
        },
    });

    onMount(() => {
        if (mode !== 'scroll' || !fallback || !ref) {
            return;
        }

        const native =
            typeof CSS !== 'undefined' &&
            CSS.supports('animation-timeline', 'view()');
        const prefersReduce =
            typeof matchMedia === 'function' &&
            matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (native || prefersReduce) {
            return;
        }

        const scene = ref;
        let handle: { destroy: () => void } | undefined;
        let cancelled = false;

        import('@/lib/scroll-timeline.js').then(({ scrollTimeline }) => {
            if (cancelled) {
                return;
            }

            handle = scrollTimeline(scene, {
                range: 'cover',
                onProgress: (t) =>
                    scene.style.setProperty('--parallax-progress', String(t)),
            });
        });

        return () => {
            cancelled = true;
            handle?.destroy();
        };
    });
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="parallax"
    {...restProps}
    style:--parallax-range="{range}px"
    class={cn(
        'relative block overflow-clip',
        mode === 'scroll' && 'parallax-scene',
        className,
    )}
>
    {@render children()}
</svelte:element>
