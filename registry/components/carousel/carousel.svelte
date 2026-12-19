<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { CarouselAlign, CarouselControls } from './context.js';

    export type CarouselProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        loop?: boolean;
        align?: CarouselAlign;
        autoplay?: number;
        drag?: boolean;
        controls?: CarouselControls;
        gap?: string;
        label?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import { setCarouselContext } from './context.js';
    import type { CarouselHandle } from './carousel.svelte.js';

    let {
        ref = $bindable(null),
        loop = false,
        align = 'start',
        autoplay = 0,
        drag = true,
        controls = 'always',
        gap = '1rem',
        label = 'Carousel',
        class: className,
        children,
        ...restProps
    }: CarouselProps = $props();

    const motion = useReducedMotion();

    let ids = $state<number[]>([]);
    let active = $state(0);
    let canPrev = $state(false);
    let canNext = $state(false);
    let handle: CarouselHandle | null = null;
    let nextId = 0;

    setCarouselContext({
        get loop() {
            return loop;
        },
        get align() {
            return align;
        },
        get autoplay() {
            return autoplay;
        },
        get drag() {
            return drag;
        },
        get controls() {
            return controls;
        },
        reduced: () => motion.current,
        count: () => ids.length,
        active: () => active,
        canPrev: () => canPrev,
        canNext: () => canNext,
        register: () => {
            const id = nextId++;
            ids = [...ids, id];

            return id;
        },
        unregister: (id) => {
            ids = ids.filter((entry) => entry !== id);
        },
        position: (id) => ids.indexOf(id),
        setHandle: (next) => (handle = next),
        setActive: (index) => (active = index),
        setReach: (prev, next) => {
            canPrev = prev;
            canNext = next;
        },
        prev: () => handle?.prev(),
        next: () => handle?.next(),
        goto: (index) => handle?.goto(index),
    });
</script>

<div
    bind:this={ref}
    data-tlxk="carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label={label}
    style:--carousel-gap={gap}
    style:--carousel-align={align}
    {...restProps}
    class={cn('group relative', className)}
>
    {@render children()}
</div>
