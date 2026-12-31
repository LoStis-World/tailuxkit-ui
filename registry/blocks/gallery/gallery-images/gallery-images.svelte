<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryImage = {
        src: PictureSource;
        alt: string;
        caption?: string;
    };

    export type GalleryImagesProps<T extends GalleryImage = GalleryImage> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            layout?: 'grid' | 'columns';
            images?: T[];
            media?: Snippet<[image: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends GalleryImage = GalleryImage">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Gallery',
        title = 'Inside the guesthouse',
        description = 'Five rooms under one roof, a garden and a kitchen that is open all day.',
        layout = 'grid',
        images = [],
        media,
        class: className,
        ...restProps
    }: GalleryImagesProps<T> = $props();

    const placeholders = [
        { caption: 'Garden room', ratio: 'aspect-4/5' },
        { caption: 'Kitchen', ratio: 'aspect-4/3' },
        { caption: 'Reading corner', ratio: 'aspect-square' },
        { caption: 'Bathroom', ratio: 'aspect-3/4' },
        { caption: 'Terrace', ratio: 'aspect-3/2' },
        { caption: 'Hallway', ratio: 'aspect-4/5' },
    ];

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-images"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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

    <ul
        role="list"
        data-layout={layout}
        class="group/gallery grid auto-rows-[10rem] grid-cols-2 gap-3 data-[layout=columns]:block data-[layout=columns]:columns-2 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-4 md:data-[layout=columns]:columns-3"
    >
        {#each { length: images.length || (layout === 'grid' ? 5 : placeholders.length) } as _, i (i)}
            {const image = $derived(images[i])}
            {const placeholder = $derived(
                placeholders[i % placeholders.length],
            )}
            {const caption = $derived(
                image ? image.caption : placeholder.caption,
            )}
            <li
                class="group/tile relative overflow-clip rounded-[calc(var(--radius)*2)] group-data-[layout=columns]/gallery:mb-3 group-data-[layout=columns]/gallery:break-inside-avoid group-data-[layout=grid]/gallery:first:col-span-2 group-data-[layout=grid]/gallery:first:row-span-2 sm:group-data-[layout=columns]/gallery:mb-4"
            >
                <figure class="size-full">
                    {#if image && media}
                        <div
                            class="w-full group-data-[layout=grid]/gallery:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-[scale] [&_img]:duration-900 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/tile:[&_img]:scale-104 group-data-[layout=grid]/gallery:[&_img]:h-full [&_picture]:contents"
                        >
                            {@render media(image, i)}
                        </div>
                    {:else if image}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 34}rem, (min-width: 48rem) ${zoom * 47}vw, ${zoom * 92}vw`}
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            class="w-full object-cover transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/tile:scale-104 group-data-[layout=grid]/gallery:h-full"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'w-full group-data-[layout=grid]/gallery:h-full',
                                tints[i % tints.length],
                                placeholder.ratio,
                            )}
                        ></div>
                    {/if}
                    {#if caption}
                        <figcaption
                            class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-5 pt-14 pb-4 font-medium text-white"
                        >
                            {caption}
                        </figcaption>
                    {/if}
                </figure>
            </li>
        {/each}
    </ul>
</section>
