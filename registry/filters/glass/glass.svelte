<script lang="ts">
    type GlassVariant = 'liquid' | 'crystal' | 'ripple';

    type GlassProps = {
        id?: string;
        variant?: GlassVariant;
        frequency?: number;
        scale?: number;
        detail?: number;
    };

    let {
        id = 'glass',
        variant = 'liquid',
        frequency = 0.008,
        scale = 40,
        detail = 2,
    }: GlassProps = $props();
</script>

<svg
    aria-hidden="true"
    class="absolute left-[-100vw] size-0"
    data-tlxk="glass"
    width="0"
    height="0"
>
    <defs>
        <filter
            {id}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            color-interpolation-filters="sRGB"
        >
            <feTurbulence
                type={variant === 'crystal' ? 'turbulence' : 'fractalNoise'}
                baseFrequency={frequency}
                numOctaves={Math.round(detail)}
                seed="14"
                result="noise"
            />
            <feGaussianBlur
                in="noise"
                stdDeviation={variant === 'crystal' ? 0.7 : 1.5}
                result="softNoise"
            />

            {#if variant === 'ripple'}
                <feTurbulence
                    type="turbulence"
                    baseFrequency={frequency * 4}
                    numOctaves="2"
                    seed="7"
                    result="fine"
                />
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="softNoise"
                    {scale}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="broad"
                />
                <feDisplacementMap
                    in="broad"
                    in2="fine"
                    scale={scale * 0.35}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result={id}
                />
            {:else}
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="softNoise"
                    {scale}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result={id}
                />
            {/if}
        </filter>
    </defs>
</svg>
