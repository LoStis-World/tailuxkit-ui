<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryPolaroidImage = {
        src: string;
        alt: string;
        caption?: string;
    };

    export type GalleryPolaroidProps<
        T extends GalleryPolaroidImage = GalleryPolaroidImage,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        images?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends GalleryPolaroidImage = GalleryPolaroidImage"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Summer camp',
        title = 'Two weeks by the lake',
        description = 'Canoes, campfires and one very stubborn tent. A few pictures from this year.',
        images = [],
        media,
        class: className,
        ...restProps
    }: GalleryPolaroidProps<T> = $props();

    const placeholders = [
        'First morning',
        'The jetty',
        'Canoe race',
        'Campfire',
        'Last swim',
    ];
    const tilts = [
        '-rotate-3',
        'rotate-2',
        '-rotate-1',
        'rotate-3',
        '-rotate-2',
    ];
    const lifts = ['mt-0', 'mt-8', 'mt-2', 'mt-10', 'mt-4'];
    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-polaroid"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-14 max-w-2xl text-center">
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

    <ul
        role="list"
        class="flex flex-wrap items-start justify-center gap-x-6 gap-y-10 sm:gap-x-8"
    >
        {#each { length: images.length || placeholders.length } as _, i (i)}
            {const image = $derived(images[i])}
            {const caption = $derived(
                image ? image.caption : placeholders[i % placeholders.length],
            )}
            <li
                class={cn(
                    'w-[min(72vw,15rem)] sm:w-60',
                    tilts[i % tilts.length],
                    lifts[i % lifts.length],
                    'max-sm:mt-0',
                )}
            >
                <figure
                    class="bg-card p-3 pb-4 text-card-foreground shadow-[0_2px_4px_oklch(0_0_0/0.06),0_16px_32px_-16px_oklch(0_0_0/0.35)] ring-1 ring-foreground/5"
                >
                    {#if image && media}
                        <div
                            class="aspect-square w-full overflow-clip [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(image, i)}
                        </div>
                    {:else if image}
                        <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            class="aspect-square w-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'aspect-square w-full',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                    {#if caption}
                        <figcaption
                            class="mt-3 text-center font-heading text-base"
                        >
                            {caption}
                        </figcaption>
                    {/if}
                </figure>
            </li>
        {/each}
    </ul>
</section>
