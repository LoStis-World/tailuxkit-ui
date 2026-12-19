<script lang="ts">
    type GrainFilterProps = {
        id?: string;
        frequency?: number;
        intensity?: number;
    };
    let {
        id = 'grain-filter',
        frequency = 0.9,
        intensity = 0.35,
    }: GrainFilterProps = $props();
</script>

<svg
    aria-hidden="true"
    class="absolute left-[-100vw] size-0"
    data-tlxk="grain-filter"
>
    <defs>
        <filter {id}>
            <feTurbulence
                type="fractalNoise"
                baseFrequency={frequency}
                numOctaves="2"
                stitchTiles="stitch"
                result="noise"
            />
            <feColorMatrix
                in="noise"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.33 0.33 0.33 0 0"
                result="mono"
            />
            <feComponentTransfer in="mono" result={id}>
                <feFuncA type="linear" slope={intensity} />
            </feComponentTransfer>
            <feComposite in={id} in2="SourceGraphic" operator="over" />
        </filter>
    </defs>
</svg>
