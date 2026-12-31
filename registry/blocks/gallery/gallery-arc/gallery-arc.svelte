<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryArcSlide = {
        title: string;
        detail?: string;
        image?: PictureSource;
        alt?: string;
        href?: string;
    };

    export type GalleryArcProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        slides?: GalleryArcSlide[];
        slide?: Snippet<[slide: GalleryArcSlide, index: number]>;
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as Carousel from '@/components/carousel';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Spring program',
        title = 'Seven rooms, seven painters',
        description = 'Every room belongs to one artist for three months. Walk past them here first.',
        slides = [
            { title: 'Salt and slate', detail: 'Room 1, Ida Moen' },
            { title: 'The long table', detail: 'Room 2, Jonas Weir' },
            { title: 'Harbor, 5 am', detail: 'Room 3, Lena Aas' },
            { title: 'Rooms without doors', detail: 'Room 4, Tom Rask' },
            { title: 'Nine kinds of white', detail: 'Room 5, Mira Holt' },
            { title: 'Letters to a lighthouse', detail: 'Room 6, Per Lunde' },
            { title: 'After the rain', detail: 'Room 7, Nora Vik' },
        ],
        slide,
        label = 'Pictures',
        class: className,
        ...restProps
    }: GalleryArcProps = $props();

    const shades = [13, 19, 10, 16, 7];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-arc"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <div class="mx-auto max-w-2xl px-4 text-center sm:px-6">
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

    <Carousel.Root
        loop
        align="center"
        gap="1.25rem"
        {label}
        class="@container mx-auto mt-4 max-w-[100rem] [--card:min(62cqw,11rem)] [--turn:0.5] sm:[--card:15rem] sm:[--turn:0.85]"
    >
        <Carousel.Content
            class="overflow-y-hidden pt-24 pb-28 perspective-[1100px] mask-x-from-92% mask-x-to-100%"
        >
            {#each slides as entry, i (i)}
                <Carousel.Item
                    basis="var(--card)"
                    class="group/slide view-progress transform-3d [--half:calc((100cqw+var(--card))/2)] [--arc:0] [--view-progress-axis:inline] motion-safe:supports-[animation-timeline:view()]:[--arc:calc((1-var(--view-progress)*2)*var(--turn))]"
                >
                    <figure
                        data-tlxk="gallery-arc-slide"
                        class="relative translate-x-[calc(var(--half)/var(--turn)*sin(var(--arc)*1rad)-var(--half)/var(--turn)*var(--arc))] translate-z-[calc(var(--half)/var(--turn)*(1-cos(var(--arc)*1rad)))] translate-3d rotate-y-[calc(var(--arc)*-1rad)]"
                    >
                        <div
                            style:--shade="{shades[i % shades.length]}%"
                            class="min-h-0 aspect-3/4 overflow-hidden rounded-[calc(var(--radius)*2)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]"
                        >
                            {#if slide}
                                {@render slide(entry, i)}
                            {:else if entry.image}
                                <Picture
                                    box={3 / 4}
                                    sizes={(zoom) =>
                                        `(min-width: 80rem) ${zoom * 15}rem, (min-width: 64rem) ${zoom * 24}vw, (min-width: 48rem) ${zoom * 32}vw, ${zoom * 46}vw`}
                                    src={entry.image}
                                    alt={entry.alt ?? ''}
                                    loading="lazy"
                                    draggable="false"
                                    class="size-full object-cover"
                                />
                            {/if}
                        </div>
                        <figcaption
                            class="absolute inset-x-0 top-full pt-5 text-center group-data-[carousel-side=next]/slide:opacity-0 group-data-[carousel-side=prev]/slide:opacity-0 motion-safe:transition-opacity motion-safe:duration-300"
                        >
                            <span class="block leading-snug font-medium">
                                {#if entry.href}
                                    <a
                                        href={entry.href}
                                        class="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                    >
                                        {entry.title}
                                    </a>
                                {:else}
                                    {entry.title}
                                {/if}
                            </span>
                            {#if entry.detail}
                                <span
                                    class="mt-0.5 block text-muted-foreground"
                                >
                                    {entry.detail}
                                </span>
                            {/if}
                        </figcaption>
                    </figure>
                </Carousel.Item>
            {/each}
        </Carousel.Content>
        <div class="flex items-center justify-center gap-5">
            <Carousel.Previous class="static size-11 translate-none" />
            <Carousel.Dots />
            <Carousel.Next class="static size-11 translate-none" />
        </div>
    </Carousel.Root>
</section>
