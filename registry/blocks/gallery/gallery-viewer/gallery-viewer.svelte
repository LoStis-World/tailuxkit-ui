<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryViewerImage = {
        src: PictureSource;
        alt: string;
        caption?: string;
    };

    export type GalleryViewerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        images?: GalleryViewerImage[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'The new bakery',
        title = 'A walk through the shop',
        legend = 'Choose a picture',
        images = [],
        class: className,
        ...restProps
    }: GalleryViewerProps = $props();

    const uid = $props.id();

    const placeholders = [
        'Shop window',
        'Counter',
        'Oven room',
        'Bread wall',
        'Window seats',
        'Back yard',
    ];
    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];

    const slides = $derived(
        images.length
            ? images.map((image) => ({
                  image,
                  caption: image.caption ?? image.alt,
              }))
            : placeholders.map((caption) => ({ image: undefined, caption })),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-viewer"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <fieldset
        style:--count={slides.length}
        class="grid grid-cols-[repeat(var(--count),minmax(0,1fr))] gap-2 sm:gap-3"
    >
        <legend class="sr-only">{legend}</legend>
        {#each slides as slide, i (i)}
            <input
                type="radio"
                name="{uid}-picture"
                id="{uid}-{i}"
                checked={i === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="gallery-viewer-thumb"
                style:grid-column={i + 1}
                class="row-start-2 mt-1 block cursor-pointer overflow-clip rounded-[calc(var(--radius)*1.25)] opacity-60 ring-offset-2 ring-offset-background transition-opacity duration-300 hover:opacity-100 [:checked+&]:opacity-100 [:checked+&]:ring-2 [:checked+&]:ring-primary [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                {#if slide.image}
                    <Picture
                        box={1}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 11}rem, ${zoom * 15}vw`}
                        src={slide.image.src}
                        alt=""
                        loading="lazy"
                        class="aspect-square w-full object-cover"
                    />
                {:else}
                    <span
                        aria-hidden="true"
                        class={cn(
                            'block aspect-square w-full',
                            tints[i % tints.length],
                        )}
                    ></span>
                {/if}
                <span class="sr-only">{slide.caption}</span>
            </label>
            <figure
                data-tlxk="gallery-viewer-stage"
                class="col-span-full row-start-1 hidden transition-[opacity,filter] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:opacity-0 motion-safe:starting:blur-md [:checked+label+&]:block"
            >
                {#if slide.image}
                    <Picture
                        box={1.6}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 69}rem, ${zoom * 96}vw`}
                        src={slide.image.src}
                        alt={slide.image.alt}
                        class="aspect-16/10 w-full rounded-[calc(var(--radius)*2.5)] object-cover"
                    />
                {:else}
                    <div
                        aria-hidden="true"
                        class={cn(
                            'aspect-16/10 w-full rounded-[calc(var(--radius)*2.5)]',
                            tints[i % tints.length],
                        )}
                    ></div>
                {/if}
                <figcaption
                    class="mt-4 mb-2 flex items-baseline justify-between gap-4"
                >
                    <span class="leading-snug font-medium">
                        {slide.caption}
                    </span>
                    <span
                        aria-hidden="true"
                        class="text-muted-foreground tabular-nums"
                    >
                        {i + 1} / {slides.length}
                    </span>
                </figcaption>
            </figure>
        {/each}
    </fieldset>
</section>
