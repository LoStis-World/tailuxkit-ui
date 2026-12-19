<script lang="ts" module>
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { type VariantProps, tv } from 'tailwind-variants';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';

    export const gridVariants = tv({
        base: 'grid auto-grid',
        variants: {
            gap: {
                '3xs': 'gap-[clamp(0.25rem,_0.2rem_+_0.25vw,_0.375rem)]',
                '2xs': 'gap-[clamp(0.5rem,_0.4rem_+_0.4vw,_0.75rem)]',
                xs: 'gap-[clamp(0.75rem,_0.6rem_+_0.6vw,_1rem)]',
                sm: 'gap-[clamp(1rem,_0.8rem_+_0.8vw,_1.5rem)]',
                md: 'gap-[clamp(1.5rem,_1.1rem_+_1.5vw,_2.25rem)]',
                lg: 'gap-[clamp(2.25rem,_1.5rem_+_3vw,_3.5rem)]',
                xl: 'gap-[clamp(3rem,_2rem_+_4vw,_6rem)]',
                '2xl': 'gap-[clamp(4rem,_2.5rem_+_6vw,_8rem)]',
                '3xl': 'gap-[clamp(6rem,_3rem_+_10vw,_10rem)]',
            },
        },
        defaultVariants: {
            gap: 'sm',
        },
    });

    export type GridVariantProps = VariantProps<typeof gridVariants>['gap'];
    export type GridProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'ul' | 'ol' | 'section';
        minItemWidth?: string;
        gap?: GridVariantProps;
        children: Snippet;
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        as = 'div',
        minItemWidth = '16rem',
        gap = 'sm',
        class: className,
        children,
        ...restProps
    }: GridProps = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="grid"
    {...restProps}
    style:--grid-min={minItemWidth}
    style:--grid-gap={gap}
    class={cn(gridVariants({ gap }), className)}
>
    {@render children()}
</svelte:element>
