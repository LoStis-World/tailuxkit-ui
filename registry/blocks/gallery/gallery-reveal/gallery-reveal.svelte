<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryRevealImage = {
        src?: PictureSource;
        alt?: string;
        caption: string;
        detail?: string;
    };

    export type GalleryRevealProps<
        T extends GalleryRevealImage = GalleryRevealImage,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        images?: T[];
        media?: Snippet<[image: T, index: number]>;
    };
</script>

<script lang="ts" generics="T extends GalleryRevealImage = GalleryRevealImage">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultImages: GalleryRevealImage[] = [
        { caption: 'Harbor library', detail: 'Bergen, 2025' },
        { caption: 'Timber stairwell', detail: 'Voss, 2024' },
        { caption: 'Reading room', detail: 'Bergen, 2025' },
        { caption: 'Boathouse', detail: 'Os, 2023' },
        { caption: 'Studio courtyard', detail: 'Bergen, 2022' },
        { caption: 'Ferry terminal', detail: 'Stord, 2026' },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Buildings by the water',
        description = 'Six projects from the last five years, from a harbor library to a ferry terminal.',
        images = defaultImages as T[],
        media,
        class: className,
        ...restProps
    }: GalleryRevealProps<T> = $props();

    const tiles = [
        {
            reveal: 'reveal-wipe-up',
            span: 'md:col-span-4',
            ratio: 'md:aspect-16/10',
        },
        {
            reveal: 'reveal-wipe-left',
            span: 'md:col-span-2',
            ratio: 'md:aspect-4/5',
        },
        {
            reveal: 'reveal-iris',
            span: 'md:col-span-2',
            ratio: 'md:aspect-square',
        },
        {
            reveal: 'reveal-wipe-down',
            span: 'md:col-span-2',
            ratio: 'md:aspect-square',
        },
        {
            reveal: 'reveal-corner',
            span: 'md:col-span-2',
            ratio: 'md:aspect-square',
        },
        {
            reveal: 'reveal-wipe-right',
            span: 'md:col-span-6',
            ratio: 'md:aspect-21/9',
        },
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-reveal"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        {#if description}
            <p class="max-w-md text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="grid gap-x-4 gap-y-10 md:grid-cols-6">
        {#each images as image, i (i)}
            {const tile = $derived(tiles[i % tiles.length])}
            <li class={tile.span}>
                <figure class="flex flex-col gap-3">
                    <div
                        style:--shade="{((i % 5) + 1) * 3 + 4}%"
                        class={cn(
                            'min-h-0 aspect-4/3 overflow-clip rounded-[calc(var(--radius)*2)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                            tile.ratio,
                            tile.reveal,
                        )}
                    >
                        {#if media}
                            {@render media(image, i)}
                        {:else if image.src}
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) 69rem, (min-width: 48rem) 96vw, ${zoom * 96}vw`}
                                src={image.src}
                                alt={image.alt ?? ''}
                                loading="lazy"
                            />
                        {/if}
                    </div>
                    <figcaption
                        class="flex items-baseline justify-between gap-4"
                    >
                        <span class="font-medium">{image.caption}</span>
                        {#if image.detail}
                            <span class="text-muted-foreground">
                                {image.detail}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
