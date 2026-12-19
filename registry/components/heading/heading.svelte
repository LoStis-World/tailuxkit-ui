<script lang="ts" module>
    import { tv } from 'tailwind-variants';
    import type { VariantProps } from 'tailwind-variants';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

    export const heading = tv({
        base: 'mb-[0.5em] scroll-mt-20 font-heading font-semibold text-balance last:mb-0',
        variants: {
            as: {
                h1: 'text-[clamp(2rem,1.55rem+1.9vw,3rem)]/[1.15] tracking-[-0.025em]',
                h2: 'text-[clamp(1.625rem,1.4rem+1vw,2.25rem)]/[1.2] tracking-[-0.02em]',
                h3: 'text-[clamp(1.375rem,1.25rem+0.55vw,1.75rem)]/[1.3] tracking-[-0.015em]',
                h4: 'text-[clamp(1.1875rem,1.13rem+0.28vw,1.4375rem)]/[1.4] tracking-[-0.01em]',
                h5: 'text-[clamp(1.0625rem,1.04rem+0.12vw,1.1875rem)]/[1.45] font-medium',
                h6: 'text-[clamp(1rem,0.99rem+0.06vw,1.0625rem)]/[1.5] font-medium',
            },
            display: { true: '' },
            accent: {
                none: '',
                accent: 'relative pl-4 before:absolute before:-top-[0.5rem] before:left-0 before:h-[calc(100%+0.25em)] before:w-20 before:-z-1 before:bg-primary',
            },
            effect: {
                none: 'text-foreground',
                gradient:
                    'bg-linear-to-r from-foreground to-accent bg-clip-text text-transparent',
                outline:
                    '[-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor]',
            },
        },
        compoundVariants: [
            {
                as: 'h1',
                display: true,
                class: 'text-[clamp(3rem,1.6rem+6vw,5.5rem)]/[1] tracking-[-0.04em]',
            },
            {
                as: 'h2',
                display: true,
                class: 'text-[clamp(2.5rem,1.8rem+3vw,4rem)]/[1.05] tracking-[-0.035em]',
            },
        ],
        defaultVariants: { as: 'h2', accent: 'none', effect: 'none' },
    });

    export type HeadingAccent = VariantProps<typeof heading>['accent'];
    export type HeadingEffect = VariantProps<typeof heading>['effect'];
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        as = 'h2',
        display = false,
        accent = 'none',
        effect = 'none',
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: HeadingLevel;
        display?: boolean;
        accent?: HeadingAccent;
        effect?: HeadingEffect;
        children: Snippet;
    } = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="heading"
    {...restProps}
    class={cn(heading({ as, display, accent, effect }), className)}
>
    {@render children()}
</svelte:element>
