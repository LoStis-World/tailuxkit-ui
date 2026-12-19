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
        },
        variants: {
            rules: {
                solid: { root: 'border-y' },
                dashed: { root: 'border-y border-dashed' },
                none: {},
            },
            rails: {
                lines: { inner: 'border-x' },
                dashed: { inner: 'border-x border-dashed' },
                hatch: {
                    inner: "border-x before:absolute before:inset-y-0 before:right-full before:w-(--section-frame-rail) before:bg-[repeating-linear-gradient(-45deg,var(--section-frame-hatch)_0_1px,transparent_1px_8px)] before:content-[''] after:absolute after:inset-y-0 after:left-full after:w-(--section-frame-rail) after:bg-[repeating-linear-gradient(-45deg,var(--section-frame-hatch)_0_1px,transparent_1px_8px)] after:content-['']",
                },
                none: {},
            },
            corners: {
                square: {
                    corner: 'size-[9px] border border-border bg-background',
                },
                plus: {
                    corner: "size-[13px] before:absolute before:inset-x-0 before:top-1/2 before:h-px before:-translate-y-1/2 before:bg-foreground/50 before:content-[''] after:absolute after:inset-y-0 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-foreground/50 after:content-['']",
                },
                none: { corner: 'hidden' },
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
        corners = 'square',
        max = '72rem',
        rail = '2rem',
        innerClass,
        class: className,
        children,
        ...restProps
    }: SectionFrameProps = $props();

    const styles = $derived(sectionFrameVariants({ rules, rails, corners }));
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="section-frame"
    {...restProps}
    style:--section-frame-max={max}
    style:--section-frame-rail={rail}
    class={cn(styles.root(), className)}
>
    <div class={cn(styles.inner(), innerClass)}>
        {@render children()}
        {#if rules !== 'none' && rails !== 'none'}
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
                    'bottom-[-0.5px] left-[-0.5px] -translate-x-1/2 translate-y-1/2',
                )}
            ></span>
            <span
                aria-hidden="true"
                class={cn(
                    styles.corner(),
                    'right-[-0.5px] bottom-[-0.5px] translate-1/2',
                )}
            ></span>
        {/if}
    </div>
</svelte:element>
