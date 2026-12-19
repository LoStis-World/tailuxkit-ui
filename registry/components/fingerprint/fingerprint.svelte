<script lang="ts" module>
    import type { SVGAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { FingerprintPattern } from './draw.js';

    export type FingerprintProps = Omit<
        WithElementRef<SVGAttributes<SVGSVGElement>, SVGSVGElement>,
        'children' | 'values'
    > & {
        value: string;
        pattern?: FingerprintPattern;
        color?: string;
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import {
        drawFingerprint,
        fingerprintHeight,
        fingerprintWidth,
    } from './draw.js';

    let {
        ref = $bindable(null),
        value,
        pattern,
        color = 'var(--primary)',
        label,
        class: className,
        ...restProps
    }: FingerprintProps = $props();

    const layers = $derived(drawFingerprint(value, pattern));
</script>

<svg
    bind:this={ref}
    data-tlxk="fingerprint"
    viewBox="0 0 {fingerprintWidth} {fingerprintHeight}"
    preserveAspectRatio="xMidYMid slice"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : 'true'}
    {...restProps}
    style:--fingerprint={color}
    class={cn(
        'block size-full bg-[color-mix(in_oklab,var(--fingerprint)_12%,var(--card))] text-(--fingerprint)',
        className,
    )}
>
    {#each layers as layer, index (index)}
        <path
            d={layer.d}
            opacity={layer.opacity}
            fill={layer.stroke ? 'none' : 'currentColor'}
            stroke={layer.stroke ? 'currentColor' : undefined}
            stroke-width={layer.stroke}
            stroke-linecap={layer.stroke ? 'round' : undefined}
        />
    {/each}
</svg>
