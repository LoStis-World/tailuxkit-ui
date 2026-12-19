<script lang="ts" module>
    import { tv } from 'tailwind-variants';
    import type { VariantProps } from 'tailwind-variants';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export const pattern = tv({
        base: 'relative isolate before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:bg-center',
        variants: {
            variant: {
                dots: 'before:bg-pattern-dots',
                grid: 'before:bg-pattern-grid',
                checkerboard: 'before:bg-pattern-checkerboard',
                lines: 'before:bg-pattern-lines',
                crosshatch: 'before:bg-pattern-crosshatch',
                isometric: 'before:bg-pattern-isometric',
            },
            fade: {
                true: 'before:mask-radial-from-40% before:mask-radial-to-85%',
            },
        },
        defaultVariants: { variant: 'dots' },
    });

    export type PatternVariant = VariantProps<typeof pattern>['variant'];
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        as = 'div',
        variant = 'dots',
        spacing,
        angle,
        lineWidth,
        color,
        fade = false,
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'section' | 'article' | 'figure' | 'aside';
        variant?: PatternVariant;
        spacing?: string;
        angle?: string;
        lineWidth?: string;
        color?: string;
        fade?: boolean;
        children?: Snippet;
    } = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="pattern"
    {...restProps}
    style:--pattern-spacing={spacing}
    style:--pattern-line-width={lineWidth}
    style:--pattern-color={color}
    style:--pattern-angle={angle}
    class={cn(pattern({ variant, fade }), className)}
>
    {@render children?.()}
</svelte:element>
