<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryCompareImage = {
        src: PictureSource;
        alt: string;
    };

    export type GalleryCompareProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        beforeImage?: GalleryCompareImage | null;
        afterImage?: GalleryCompareImage | null;
        beforeMedia?: Snippet;
        afterMedia?: Snippet;
        beforeLabel?: string;
        afterLabel?: string;
        label?: string;
        orientation?: 'horizontal' | 'vertical';
        edge?: 'straight' | 'wave';
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { CompareSlider } from '@/components/compare-slider';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Renovation',
        title = 'Same room, eight weeks later',
        description = 'Drag the handle to see the living room before and after. The walls, floor and window are new; the layout stayed.',
        beforeImage = null,
        afterImage = null,
        beforeMedia,
        afterMedia,
        beforeLabel = 'Before',
        afterLabel = 'After',
        label = 'Compare the living room before and after the renovation',
        orientation = 'horizontal',
        edge = 'straight',
        class: className,
        ...restProps
    }: GalleryCompareProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-compare"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <CompareSlider
        {label}
        {beforeLabel}
        {afterLabel}
        {orientation}
        {edge}
        class="aspect-3/2"
    >
        {#snippet before()}
            {#if beforeMedia}
                {@render beforeMedia()}
            {:else if beforeImage}
                <Picture
                    box={1.5}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 69}rem, ${zoom * 96}vw`}
                    src={beforeImage.src}
                    alt={beforeImage.alt}
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="bg-[linear-gradient(180deg,oklch(0.72_0.01_80),oklch(0.55_0.01_80)_60%,oklch(0.42_0.01_60))]"
                >
                    <div
                        class="absolute inset-x-[18%] top-[20%] h-[38%] rounded-sm bg-[oklch(0.8_0.01_80)]"
                    ></div>
                    <div
                        class="absolute inset-x-0 bottom-0 h-[28%] bg-[oklch(0.38_0.01_60)]"
                    ></div>
                </div>
            {/if}
        {/snippet}
        {#snippet after()}
            {#if afterMedia}
                {@render afterMedia()}
            {:else if afterImage}
                <Picture
                    box={1.5}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 69}rem, ${zoom * 96}vw`}
                    src={afterImage.src}
                    alt={afterImage.alt}
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="bg-[linear-gradient(180deg,oklch(0.93_0.04_85),oklch(0.85_0.06_70)_60%,oklch(0.6_0.08_50))]"
                >
                    <div
                        class="absolute inset-x-[18%] top-[20%] h-[38%] rounded-sm bg-[oklch(0.88_0.08_220)]"
                    ></div>
                    <div
                        class="absolute inset-x-0 bottom-0 h-[28%] bg-[oklch(0.55_0.09_45)]"
                    ></div>
                </div>
            {/if}
        {/snippet}
    </CompareSlider>
</section>
