<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryLightboxImage = {
        src: string;
        alt: string;
        caption?: string;
        full?: string;
    };

    export type GalleryLightboxProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        openLabel?: string;
        closeLabel?: string;
        images?: GalleryLightboxImage[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Opening week',
        title = 'Seven days of fresh bread',
        description = 'Tap a picture to see it large. Press Escape or tap outside to close it again.',
        openLabel = 'Open picture',
        closeLabel = 'Close',
        images = [],
        class: className,
        ...restProps
    }: GalleryLightboxProps = $props();

    const uid = $props.id();

    const placeholders = [
        'First loaves',
        'Queue at seven',
        'Sourdough starter',
        'Cinnamon buns',
        'The team',
        'Sold out',
        'Closing time',
        'Day two',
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
    data-tlxk="gallery-lightbox"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <ul role="list" class="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {#each slides as slide, i (i)}
            <li>
                <button
                    type="button"
                    popovertarget="{uid}-{i}"
                    data-tlxk="gallery-lightbox-thumb"
                    class="group block w-full cursor-zoom-in overflow-clip rounded-[calc(var(--radius)*1.5)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {#if slide.image}
                        <img
                            src={slide.image.src}
                            alt=""
                            loading="lazy"
                            class="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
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
                    <span class="sr-only">{openLabel}: {slide.caption}</span>
                </button>
                <div
                    id="{uid}-{i}"
                    popover
                    data-tlxk="gallery-lightbox-popover"
                    class="m-auto w-[min(92vw,64rem)] overflow-visible border-0 bg-transparent p-0 text-white not-open:scale-96 not-open:opacity-0 backdrop:bg-black/85 not-open:backdrop:opacity-0 motion-safe:transition-[opacity,scale,overlay,display] motion-safe:transition-discrete motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:open:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-[calc(150ms*var(--motion-tempo,1))] starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:opacity-0"
                >
                    <figure>
                        {#if slide.image}
                            <img
                                src={slide.image.full ?? slide.image.src}
                                alt={slide.image.alt}
                                loading="lazy"
                                class="max-h-[80vh] w-full rounded-[calc(var(--radius)*2)] object-contain"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class="aspect-16/10 w-full rounded-[calc(var(--radius)*2)] bg-neutral-700"
                            ></div>
                        {/if}
                        <figcaption
                            class="mt-3 flex items-center justify-between gap-4 text-sm"
                        >
                            <span>{slide.caption}</span>
                            <button
                                type="button"
                                popovertarget="{uid}-{i}"
                                popovertargetaction="hide"
                                class="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-900 outline-none hover:bg-white/90 focus-visible:ring-[3px] focus-visible:ring-white/60"
                            >
                                {closeLabel}
                            </button>
                        </figcaption>
                    </figure>
                </div>
            </li>
        {/each}
    </ul>
</section>
