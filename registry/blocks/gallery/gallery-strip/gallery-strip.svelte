<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryStripImage = {
        src: PictureSource;
        alt: string;
        caption?: string;
        orientation?: 'portrait' | 'landscape';
    };

    export type GalleryStripProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        images?: GalleryStripImage[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import * as Carousel from '@/components/carousel';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Field notes',
        title = 'Nine days on the coast road',
        description = 'Scroll sideways through the trip, from the first ferry to the last lighthouse.',
        images = [],
        class: className,
        ...restProps
    }: GalleryStripProps = $props();

    const placeholders: {
        caption: string;
        orientation: 'portrait' | 'landscape';
    }[] = [
        { caption: 'Morning ferry', orientation: 'landscape' },
        { caption: 'Harbor stairs', orientation: 'portrait' },
        { caption: 'Fish market', orientation: 'landscape' },
        { caption: 'Cliff path', orientation: 'portrait' },
        { caption: 'Rain at noon', orientation: 'portrait' },
        { caption: 'Last lighthouse', orientation: 'landscape' },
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
                  caption: image.caption,
                  orientation: image.orientation ?? 'landscape',
              }))
            : placeholders.map((placeholder) => ({
                  image: undefined,
                  ...placeholder,
              })),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-strip"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <Carousel.Root label={title} gap="0.75rem">
        <div
            class="mx-auto mb-10 flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6"
        >
            <div class="max-w-2xl">
                {#if eyebrow}
                    <p class="mb-4 text-sm font-medium text-primary">
                        {eyebrow}
                    </p>
                {/if}
                <Heading as="h2" class="mb-0">{title}</Heading>
            </div>
            {#if description}
                <p class="max-w-sm text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            <div class="flex gap-2 not-has-enabled:invisible max-sm:hidden">
                <Carousel.Previous>
                    {#snippet child({ props })}
                        <Button
                            {...props}
                            variant="outline"
                            size="icon-lg"
                            class="rounded-full"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M19 12H5M11 18l-6-6 6-6" />
                            </svg>
                        </Button>
                    {/snippet}
                </Carousel.Previous>
                <Carousel.Next>
                    {#snippet child({ props })}
                        <Button
                            {...props}
                            variant="outline"
                            size="icon-lg"
                            class="rounded-full"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Button>
                    {/snippet}
                </Carousel.Next>
            </div>
        </div>
        <Carousel.Content
            class="scroll-px-[max(1rem,calc((100vw-72rem)/2+1.5rem))] px-[max(1rem,calc((100vw-72rem)/2+1.5rem))]"
        >
            {#each slides as slide, i (i)}
                <Carousel.Item>
                    <figure>
                        {#if slide.image}
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 40rem) ${zoom * 37.5}rem, ${zoom * 99}vw`}
                                src={slide.image.src}
                                alt={slide.image.alt}
                                loading="lazy"
                                class={cn(
                                    'h-72 w-auto rounded-[calc(var(--radius)*2)] object-cover sm:h-112',
                                    slide.orientation === 'portrait'
                                        ? 'aspect-3/4'
                                        : 'aspect-4/3',
                                )}
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'h-72 rounded-[calc(var(--radius)*2)] sm:h-112',
                                    slide.orientation === 'portrait'
                                        ? 'aspect-3/4'
                                        : 'aspect-4/3',
                                    tints[i % tints.length],
                                )}
                            ></div>
                        {/if}
                        <figcaption class="mt-3 font-medium">
                            {#if slide.caption}
                                <span>{slide.caption}</span>
                            {/if}
                        </figcaption>
                    </figure>
                </Carousel.Item>
            {/each}
        </Carousel.Content>
    </Carousel.Root>
</section>
