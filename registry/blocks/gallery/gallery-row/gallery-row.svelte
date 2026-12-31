<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryRowImage = {
        src?: PictureSource;
        alt?: string;
        caption: string;
        detail?: string;
    };

    export type GalleryRowProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        images?: GalleryRowImage[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Season 2026',
        title = 'Seven days at the boatyard',
        legend = 'Choose a picture',
        images = [
            { caption: 'Monday', detail: 'The hull comes out of the water.' },
            { caption: 'Tuesday', detail: 'Two people scrape, one sweeps.' },
            { caption: 'Wednesday', detail: 'Rain. Everyone sorts screws.' },
            { caption: 'Thursday', detail: 'First coat, still gray.' },
            { caption: 'Friday', detail: 'The name goes back on.' },
            { caption: 'Saturday', detail: 'New rope and a borrowed crane.' },
            { caption: 'Sunday', detail: 'Afloat by noon.' },
        ],
        class: className,
        ...restProps
    }: GalleryRowProps = $props();

    const uid = $props.id();

    const shades = [
        'bg-[oklch(0.3_0_0)]',
        'bg-[oklch(0.38_0_0)]',
        'bg-[oklch(0.26_0_0)]',
        'bg-[oklch(0.42_0_0)]',
        'bg-[oklch(0.34_0_0)]',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-row"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <fieldset
        class="flex h-[44rem] min-w-0 flex-col gap-2 md:h-[min(70svh,38rem)] md:flex-row"
    >
        <legend class="sr-only">{legend}</legend>
        {#each images as image, i (i)}
            <label
                data-tlxk="gallery-row-item"
                class="group/strip @container relative min-h-11 min-w-0 flex-[1_1_0%] cursor-pointer overflow-clip rounded-[calc(var(--radius)*2)] text-white has-checked:flex-[9_1_0%] has-checked:cursor-default has-focus-visible:ring-[3px] has-focus-visible:ring-ring/60 motion-safe:transition-[flex-grow] motion-safe:duration-[calc(900ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
            >
                <input
                    type="radio"
                    name="{uid}-picture"
                    checked={i === 0}
                    class="sr-only"
                />
                {#if image.src}
                    <Picture
                        box={0.91}
                        sizes={(zoom) =>
                            `(min-width: 48rem) ${zoom * 46}rem, ${zoom * 96}vw`}
                        src={image.src}
                        alt={image.alt ?? ''}
                        loading="lazy"
                        class="absolute inset-y-0 left-1/2 h-full w-full max-w-none -translate-x-1/2 object-cover md:w-[46rem]"
                    />
                {:else}
                    <span
                        aria-hidden="true"
                        class={cn(
                            'absolute inset-0 group-hover/strip:brightness-125 motion-safe:transition-[filter] motion-safe:duration-250 group-has-checked/strip:brightness-100',
                            shades[i % shades.length],
                        )}
                    ></span>
                {/if}
                <span
                    aria-hidden="true"
                    class="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/60 to-transparent"
                ></span>
                <span
                    class="absolute bottom-3 left-4 font-medium whitespace-nowrap group-has-checked/strip:opacity-0 motion-safe:transition-opacity motion-safe:duration-150 md:bottom-4 md:left-1/2 md:-translate-x-1/2 md:rotate-180 md:[writing-mode:vertical-rl]"
                >
                    {image.caption}
                </span>
                <span
                    aria-hidden="true"
                    class="absolute bottom-6 left-6 w-max max-w-[min(24rem,80vw)] opacity-0 group-has-checked/strip:opacity-100 motion-safe:transition-opacity motion-safe:duration-250 motion-safe:group-has-checked/strip:delay-250"
                >
                    <span class="block font-heading text-2xl font-semibold">
                        {image.caption}
                    </span>
                    {#if image.detail}
                        <span class="mt-1 block text-white/90">
                            {image.detail}
                        </span>
                    {/if}
                </span>
                {#if image.detail}
                    <span class="sr-only">{image.detail}</span>
                {/if}
            </label>
        {/each}
    </fieldset>
</section>
