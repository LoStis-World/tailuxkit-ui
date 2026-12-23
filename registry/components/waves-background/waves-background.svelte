<script lang="ts">
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import type { SVGAttributes } from 'svelte/elements';

    type WavesProps = WithElementRef<
        SVGAttributes<SVGSVGElement>,
        SVGSVGElement
    > & {
        rows?: number;
        amplitude?: number;
        wavelength?: number;
        color?: string;
        animate?: boolean;
    };

    function buildWavePath(wavelength: number, amplitude: number): string {
        const periods = Math.max(1, Math.round(100 / wavelength));
        const half = 100 / periods / 2;
        let d = 'M 0 0';
        let x = 0;
        let sign = 1;

        for (let i = 0; i < periods * 2; i++) {
            const next = x + half;

            d += ` C ${x + half / 2} ${sign * amplitude} ${next - half / 2} ${sign * amplitude} ${next} 0`;
            sign *= -1;
            x = next;
        }

        return d;
    }

    let {
        ref = $bindable(null),
        rows = 3,
        amplitude = 6,
        wavelength = 40,
        color = 'var(--border)',
        animate = false,
        class: className,
        ...restProps
    }: WavesProps = $props();

    const id = $props.id();
    // svelte-ignore state_referenced_locally
    const wavePath = buildWavePath(wavelength, amplitude);
</script>

<svg
    bind:this={ref}
    data-tlxk="waves-background"
    aria-hidden="true"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    style:--waves-color={color}
    class={cn(
        'pointer-events-none absolute inset-0 -z-1 fill-none stroke-(--waves-color)',
        className,
    )}
    {...restProps}
>
    <defs>
        <clipPath id="waves-clip-{id}">
            <rect width="100" height="100" />
        </clipPath>
    </defs>
    <g clip-path="url(#waves-clip-{id})">
        <g class={cn(animate && 'animate-waves-drift motion-reduce:paused')}>
            {#each Array.from({ length: rows }) as _, i (i)}
                {const y = $derived(((i + 1) * 100) / (rows + 1))}
                <path
                    d={wavePath}
                    transform="translate(0 {y})"
                    stroke-width="1"
                    vector-effect="non-scaling-stroke"
                />
                <path
                    d={wavePath}
                    transform="translate(100 {y})"
                    stroke-width="1"
                    vector-effect="non-scaling-stroke"
                />
            {/each}
        </g>
    </g>
</svg>
