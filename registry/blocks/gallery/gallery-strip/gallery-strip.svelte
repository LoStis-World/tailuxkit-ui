<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryStripImage = {
        src: string;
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
    import { Heading } from '@/components/heading';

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
        { caption: 'Harbour stairs', orientation: 'portrait' },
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
    class={cn('py-16 sm:py-24', className)}
>
    <div
        class="mx-auto mb-10 flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6"
    >
        <div class="max-w-2xl">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        {#if description}
            <p class="max-w-sm text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <ul
        role="list"
        tabindex="0"
        aria-label={title}
        class="flex snap-x snap-mandatory scroll-px-[max(1rem,calc((100vw-72rem)/2+1.5rem))] gap-3 overflow-x-auto px-[max(1rem,calc((100vw-72rem)/2+1.5rem))] pb-4 outline-none [scrollbar-width:thin] focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:gap-4"
    >
        {#each slides as slide, i (i)}
            <li class="shrink-0 snap-start">
                <figure>
                    {#if slide.image}
                        <img
                            src={slide.image.src}
                            alt={slide.image.alt}
                            loading="lazy"
                            class={cn(
                                'h-72 rounded-[calc(var(--radius)*1.5)] object-cover sm:h-96',
                                slide.orientation === 'portrait'
                                    ? 'aspect-3/4'
                                    : 'aspect-4/3',
                            )}
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'h-72 rounded-[calc(var(--radius)*1.5)] sm:h-96',
                                slide.orientation === 'portrait'
                                    ? 'aspect-3/4'
                                    : 'aspect-4/3',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                    <figcaption class="mt-3 flex gap-3 text-sm">
                        <span
                            aria-hidden="true"
                            class="text-xs text-muted-foreground tabular-nums"
                        >
                            {String(i + 1).padStart(2, '0')}
                        </span>
                        {#if slide.caption}
                            <span>{slide.caption}</span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
