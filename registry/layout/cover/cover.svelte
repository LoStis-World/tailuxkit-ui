<script lang="ts" module>
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { type VariantProps, tv } from 'tailwind-variants';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';

    export const coverVariants = tv({
        base: 'flex min-h-(--cover-min-height) flex-col',
        variants: {
            space: {
                '3xs': 'gap-[clamp(0.25rem,_0.2rem_+_0.25vw,_0.375rem)] p-[clamp(0.25rem,_0.2rem_+_0.25vw,_0.375rem)]',
                '2xs': 'gap-[clamp(0.5rem,_0.4rem_+_0.4vw,_0.75rem)] p-[clamp(0.5rem,_0.4rem_+_0.4vw,_0.75rem)]',
                xs: 'gap-[clamp(0.75rem,_0.6rem_+_0.6vw,_1rem)] p-[clamp(0.75rem,_0.6rem_+_0.6vw,_1rem)]',
                sm: 'gap-[clamp(1rem,_0.8rem_+_0.8vw,_1.5rem)] p-[clamp(1rem,_0.8rem_+_0.8vw,_1.5rem)]',
                md: 'gap-[clamp(1.5rem,_1.1rem_+_1.5vw,_2.25rem)] p-[clamp(1.5rem,_1.1rem_+_1.5vw,_2.25rem)]',
                lg: 'gap-[clamp(2.25rem,_1.5rem_+_3vw,_3.5rem)] p-[clamp(2.25rem,_1.5rem_+_3vw,_3.5rem)]',
                xl: 'gap-[clamp(3rem,_2rem_+_4vw,_6rem)] p-[clamp(3rem,_2rem_+_4vw,_6rem)]',
                '2xl': 'gap-[clamp(4rem,_2.5rem_+_6vw,_8rem)] p-[clamp(4rem,_2.5rem_+_6vw,_8rem)]',
                '3xl': 'gap-[clamp(6rem,_3rem_+_10vw,_10rem)] p-[clamp(6rem,_3rem_+_10vw,_10rem)]',
            },
        },
        defaultVariants: {
            space: 'sm',
        },
    });

    export type CoverVariantProps = VariantProps<typeof coverVariants>['space'];
    export type CoverProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'section' | 'article' | 'main';
        minHeight?: string;
        space?: CoverVariantProps;
        top?: Snippet;
        bottom?: Snippet;
        children: Snippet;
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        as = 'div',
        minHeight = '100svh',
        space = 'sm',
        top,
        bottom,
        class: className,
        children,
        ...restProps
    }: CoverProps = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="cover"
    {...restProps}
    style:--cover-min-height={minHeight}
    class={cn(coverVariants({ space }), className)}
>
    {#if top}
        <div data-tlxk="cover-top">{@render top()}</div>
    {/if}

    <div data-tlxk="cover-center" class="my-auto">
        {@render children()}
    </div>

    {#if bottom}
        <div data-tlxk="cover-bottom">{@render bottom()}</div>
    {/if}
</svelte:element>
