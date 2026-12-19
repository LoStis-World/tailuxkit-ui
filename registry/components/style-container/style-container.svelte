<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    type StyleContainerProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        children: Snippet;
        as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'ol' | 'ul';
        variant?: 'default' | 'cubes' | 'lines' | 'lines-with-cubes' | 'arrows';
        'bg-size'?: string;
        lineWidth?: string;
        lineColor?: string;
        glow?:
            | 'none'
            | 'radial'
            | 'edge'
            | 'beam'
            | 'arc'
            | 'aurora'
            | 'mesh'
            | 'dots';
        glowPosition?:
            | 'top'
            | 'bottom'
            | 'left'
            | 'right'
            | 'top-left'
            | 'top-right'
            | 'bottom-left'
            | 'bottom-right'
            | 'center';
        glowColor?: string;
        glowTint?: string;
        glowBorder?: boolean;
        glowAnimate?: boolean;
    };

    const glowClasses = {
        none: '',
        radial: 'glow',
        edge: 'glow-edge',
        beam: 'glow-beam',
        arc: 'glow-arc',
        aurora: 'glow-aurora',
        mesh: 'glow-mesh',
        dots: 'glow-dots',
    };

    const glowPositionClasses = {
        top: 'glow-at-top',
        bottom: 'glow-at-bottom',
        left: 'glow-at-left',
        right: 'glow-at-right',
        'top-left': 'glow-at-top-left',
        'top-right': 'glow-at-top-right',
        'bottom-left': 'glow-at-bottom-left',
        'bottom-right': 'glow-at-bottom-right',
        center: 'glow-at-center',
    };

    let {
        ref = $bindable(null),
        children,
        class: className,
        as = 'div',
        variant = 'default',
        'bg-size': bgSize = '10px',
        lineWidth = '1px',
        lineColor,
        glow = 'none',
        glowPosition = 'top',
        glowColor,
        glowTint,
        glowBorder = false,
        glowAnimate = false,
        ...restProps
    }: StyleContainerProps = $props();

    // svelte-ignore state_referenced_locally
    const hasLines = variant === 'lines' || variant === 'lines-with-cubes';
    // svelte-ignore state_referenced_locally
    const hasRing =
        variant === 'cubes' ||
        variant === 'lines-with-cubes' ||
        variant === 'arrows';
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="style-container"
    style:--style-container-bg-size={hasLines
        ? `${bgSize} ${bgSize}`
        : undefined}
    style:--style-container-line-width={lineWidth}
    style:--style-container-line-color={lineColor}
    style:--glow-color={glowColor}
    style:--glow-tint={glowTint}
    class={cn(
        hasRing && 'relative ring ring-border',
        hasLines &&
            'bg-background bg-[repeating-linear-gradient(-45deg,var(--style-container-line-color,var(--border))_0,var(--style-container-line-color,var(--border))_var(--style-container-line-width),transparent_0,transparent_50%)] bg-size-(--style-container-bg-size) bg-center',
        glowClasses[glow],
        (glow !== 'none' || glowBorder) && glowPositionClasses[glowPosition],
        glowBorder && 'glow-rim',
        glowBorder && hasRing && '[--glow-rim-inset:-1px]',
        glowAnimate && 'glow-animate',
        className,
    )}
    {...restProps}
>
    {#if variant === 'cubes' || variant === 'lines-with-cubes'}
        <span
            aria-hidden="true"
            class={[
                'pointer-events-none absolute -top-1 -left-1 flex h-[calc(100%+(--spacing(2)))] w-2 flex-col justify-between select-none',
                'before:size-2 before:bg-foreground',
                'after:size-2 after:bg-foreground',
            ]}
        ></span>
        <span
            aria-hidden="true"
            class={[
                'pointer-events-none absolute -top-1 -right-1 flex h-[calc(100%+(--spacing(2)))] w-2 flex-col justify-between select-none',
                'before:size-2 before:bg-foreground',
                'after:size-2 after:bg-foreground',
            ]}
        ></span>
    {/if}

    {#if variant === 'arrows'}
        <span
            aria-hidden="true"
            class={[
                'pointer-events-none absolute -top-0.75 -bottom-0.5 -left-0.5 flex w-3 flex-col justify-between select-none',
                'before:size-3 before:border-t-4 before:border-l-4 before:border-foreground',
                'after:size-3 after:border-b-4 after:border-l-4 after:border-foreground',
            ]}
        ></span>
        <span
            aria-hidden="true"
            class={[
                'pointer-events-none absolute -top-0.75 -right-0.5 -bottom-0.5 flex w-3 flex-col justify-between select-none',
                'before:size-3 before:border-t-4 before:border-r-4 before:border-foreground',
                'after:size-3 after:border-r-4 after:border-b-4 after:border-foreground',
            ]}
        ></span>
    {/if}

    {@render children?.()}
</svelte:element>
