<script lang="ts" module>
    import type { PictureProps } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { MeltDirection, MeltEffect } from './melt.js';

    export type MeltImageItem = {
        src?: PictureProps['src'];
        srcset?: string;
        sizes?: PictureProps['sizes'];
        box?: number;
        alt?: string;
    };

    export type MeltImageProps<T extends MeltImageItem = MeltImageItem> =
        WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
            items: T[];
            active?: number;
            effect?: MeltEffect;
            direction?: MeltDirection;
            first?: 'light' | 'dark';
            strength?: number;
            softness?: number;
            duration?: number;
            media?: Snippet<[item: T, index: number]>;
            layerClass?: (index: number) => string;
        };
</script>

<script lang="ts" generics="T extends MeltImageItem = MeltImageItem">
    import { cn } from '@/lib/utils.js';
    import { Picture } from '@/components/picture';
    import { createMelt } from './melt.js';

    let {
        ref = $bindable(null),
        items,
        active = 0,
        effect = 'melt',
        direction = 'up',
        first = 'light',
        strength = 0.4,
        softness = 9,
        duration = 1200,
        media,
        layerClass,
        class: className,
        ...restProps
    }: MeltImageProps<T> = $props();

    const uid = $props.id();
    const melt = createMelt();

    const NOISE = { ink: 0.09, strands: 0.22, sand: 5 };

    const channel = $derived(
        effect === 'melt' ? '0.3 0.59 0.11 0 0' : '2.4 0 0 0 -0.7',
    );
    const sideways = $derived(direction === 'left' || direction === 'right');
</script>

<div
    bind:this={ref}
    data-tlxk="melt-image"
    data-axis={sideways ? 'x' : 'y'}
    style:--overhang="{strength * 50}%"
    {@attach melt.mount}
    {@attach () =>
        melt.show(active, { effect, direction, first, strength, duration })}
    {...restProps}
    class={cn('group/melt relative isolate overflow-clip', className)}
>
    <svg aria-hidden="true" class="absolute size-0">
        {#each ['leave', 'enter'] as side (side)}
            <filter
                id="{uid}-{side}"
                x="0"
                y="0"
                width="1"
                height="1"
                color-interpolation-filters="sRGB"
            >
                {#if effect !== 'melt'}
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency={effect === 'strands'
                            ? sideways
                                ? `0.0004 ${NOISE.strands / softness}`
                                : `${NOISE.strands / softness} 0.0004`
                            : NOISE[effect] / softness}
                        numOctaves={effect === 'sand' ? 1 : 2}
                        seed="4"
                        result="noise"
                    />
                {/if}
                <feColorMatrix
                    in={effect === 'melt' ? 'SourceGraphic' : 'noise'}
                    values={sideways
                        ? `${channel} 0 0 0 0 0.5 ${channel} 0 0 0 0 1`
                        : `0 0 0 0 0.5 ${channel} ${channel} 0 0 0 0 1`}
                    result={effect === 'melt' ? 'raw' : 'light'}
                />
                {#if effect === 'melt'}
                    <feGaussianBlur stdDeviation={softness} result="light" />
                {/if}
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="light"
                    scale="0"
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="moved"
                />
                {#if side === 'enter'}
                    <feColorMatrix data-shape in="light" result="shape" />
                    <feComposite in="moved" in2="shape" operator="in" />
                {/if}
            </filter>
        {/each}
    </svg>
    {#each items as item, i (i)}
        <div
            data-layer
            data-active={i === active || undefined}
            class={cn(
                'invisible absolute inset-0 opacity-0 transition-[opacity,visibility] duration-500 group-data-[axis=x]/melt:-inset-x-(--overhang) group-data-[axis=y]/melt:-inset-y-(--overhang) data-active:visible data-active:opacity-100 [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                layerClass?.(i),
            )}
        >
            {#if media}
                {@render media(item, i)}
            {:else}
                <Picture
                    box={item.box}
                    src={item.src}
                    srcset={item.srcset}
                    sizes={item.sizes}
                    alt={item.alt ?? ''}
                    loading="lazy"
                />
            {/if}
        </div>
    {/each}
</div>
