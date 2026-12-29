<script lang="ts" module>
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { type VariantProps, tv } from 'tailwind-variants';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';

    export const sectionFrameVariants = tv({
        slots: {
            root: 'relative w-full border-border [--section-frame-hatch:color-mix(in_oklab,var(--foreground)_12%,transparent)] [&+&]:-mt-px',
            inner: 'relative mx-auto w-[min(100%_-_2*var(--section-frame-rail),var(--section-frame-max))] border-border before:pointer-events-none after:pointer-events-none',
            corner: 'pointer-events-none absolute z-1',
            bottom: 'bottom-[-0.5px] translate-y-1/2',
        },
        variants: {
            rules: {
                solid: { root: 'border-y' },
                dashed: { root: 'border-y border-dashed' },
                none: { root: 'border-y border-transparent' },
            },
            rails: {
                lines: { inner: 'border-x' },
                dashed: { inner: 'border-x border-dashed' },
                hatch: {
                    inner: 'border-x [--section-frame-stripes:linear-gradient(to_top_left,var(--section-frame-hatch)_0.5px,transparent_0.5px_calc(50%-0.5px),var(--section-frame-hatch)_calc(50%-0.5px)_calc(50%+0.5px),transparent_calc(50%+0.5px)_calc(100%-0.5px),var(--section-frame-hatch)_calc(100%-0.5px))] before:absolute before:-top-px before:bottom-0 before:right-full before:w-(--section-frame-rail) before:bg-(image:--section-frame-stripes) before:bg-size-[12px_12px] before:[background-repeat:repeat_round] after:absolute after:-top-px after:bottom-0 after:left-full after:w-(--section-frame-rail) after:bg-(image:--section-frame-stripes) after:bg-size-[12px_12px] after:[background-repeat:repeat_round]',
                },
                none: {},
            },
            corners: {
                square: {
                    corner: 'size-[9px] border border-border bg-background',
                },
                plus: {
                    corner: 'size-[13px] before:absolute before:inset-x-0 before:top-1/2 before:h-px before:-translate-y-1/2 before:bg-foreground/50 after:absolute after:inset-y-0 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-foreground/50',
                    bottom: '[[data-corners=plus]:has(+[data-corners=plus])>*>&]:hidden',
                },
                star: {
                    corner: 'size-[min(3rem,2*var(--section-frame-rail))] before:absolute before:inset-x-0 before:top-1/2 before:h-px before:-translate-y-1/2 before:bg-linear-to-r before:from-transparent before:via-foreground before:to-transparent after:absolute after:inset-y-0 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-linear-to-b after:from-transparent after:via-foreground after:to-transparent',
                    bottom: '[[data-corners=star]:has(+[data-corners=star])>*>&]:hidden',
                },
                none: {},
            },
        },
        defaultVariants: {
            rules: 'solid',
            rails: 'lines',
            corners: 'square',
        },
    });

    type Variants = VariantProps<typeof sectionFrameVariants>;

    export type SectionFrameProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'section' | 'div' | 'header' | 'footer' | 'article' | 'aside';
        rules?: Variants['rules'];
        rails?: Variants['rails'];
        corners?: Variants['corners'];
        max?: string;
        rail?: string;
        innerClass?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        as = 'section',
        rules = 'solid',
        rails = 'lines',
        corners,
        max = '72rem',
        rail = '2rem',
        innerClass,
        class: className,
        children,
        ...restProps
    }: SectionFrameProps = $props();

    const marks = $derived(
        corners ?? (rules === 'none' || rails === 'none' ? 'none' : 'square'),
    );
    const styles = $derived(
        sectionFrameVariants({ rules, rails, corners: marks }),
    );
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="section-frame"
    data-corners={marks}
    {...restProps}
    style:--section-frame-max={max}
    style:--section-frame-rail={rail}
    class={cn(styles.root(), className)}
>
    <div class={cn(styles.inner(), innerClass)}>
        {@render children()}
        {#if marks !== 'none'}
            <span
                aria-hidden="true"
                class={cn(
                    styles.corner(),
                    'top-[-0.5px] left-[-0.5px] -translate-1/2',
                )}
            ></span>
            <span
                aria-hidden="true"
                class={cn(
                    styles.corner(),
                    'top-[-0.5px] right-[-0.5px] translate-x-1/2 -translate-y-1/2',
                )}
            ></span>
            <span
                aria-hidden="true"
                class={cn(
                    styles.corner(),
                    styles.bottom(),
                    'left-[-0.5px] -translate-x-1/2',
                )}
            ></span>
            <span
                aria-hidden="true"
                class={cn(
                    styles.corner(),
                    styles.bottom(),
                    'right-[-0.5px] translate-x-1/2',
                )}
            ></span>
        {/if}
    </div>
</svelte:element>
