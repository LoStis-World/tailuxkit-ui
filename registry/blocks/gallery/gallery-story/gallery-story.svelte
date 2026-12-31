<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryStoryEntry = {
        title: string;
        text: string;
        image?: { src: PictureSource; alt: string };
        caption?: string;
    };

    export type GalleryStoryProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        entries?: GalleryStoryEntry[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Photo essay',
        title = 'The island that has no cars',
        entries = [
            {
                title: 'Arrival',
                text: 'The boat docks twice a day. Everyone who gets off walks, and so does the post.',
                caption: 'The pier at eight in the morning.',
            },
            {
                title: 'The only shop',
                text: 'Bread on Tuesdays and Fridays, newspapers a day late, and a notice board that tells you who has a bike to lend.',
                caption: 'Notice board, mostly lost cats.',
            },
            {
                title: 'Low tide',
                text: 'Twice a day the sea pulls back far enough to walk to the next island. Nobody is in a hurry to do so.',
                caption: 'The sandbank at four.',
            },
            {
                title: 'Leaving',
                text: 'The last boat leaves at six. The island goes quiet in about ten minutes.',
                caption: 'From the back of the evening boat.',
            },
        ],
        class: className,
        ...restProps
    }: GalleryStoryProps = $props();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-story"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-14 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div class="flex flex-col gap-16 sm:gap-24">
        {#each entries as entry, i (entry.title)}
            {const wide = $derived(i % 3 === 0)}
            <article
                data-tlxk="gallery-story-entry"
                class={cn(
                    'grid gap-6',
                    !wide &&
                        'md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end md:gap-12',
                    !wide &&
                        i % 3 === 2 &&
                        'md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]',
                )}
            >
                <figure class={cn(!wide && i % 3 === 2 && 'md:order-2')}>
                    {#if entry.image}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) 69rem, (min-width: 40rem) 96vw, ${zoom * 96}vw`}
                            src={entry.image.src}
                            alt={entry.image.alt}
                            loading="lazy"
                            class={cn(
                                'w-full rounded-[calc(var(--radius)*2.5)] object-cover',
                                wide
                                    ? 'aspect-4/3 sm:aspect-21/9'
                                    : 'aspect-4/5',
                            )}
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'w-full rounded-[calc(var(--radius)*2.5)]',
                                wide
                                    ? 'aspect-4/3 sm:aspect-21/9'
                                    : 'aspect-4/5',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                    {#if entry.caption}
                        <figcaption class="mt-3 text-muted-foreground">
                            {entry.caption}
                        </figcaption>
                    {/if}
                </figure>
                <div
                    class={cn(
                        wide && 'max-w-2xl md:ms-auto md:me-[8%]',
                        !wide && 'md:pb-10',
                    )}
                >
                    <Heading
                        as="h3"
                        class="mb-0 text-3xl font-semibold tracking-tight"
                    >
                        {entry.title}
                    </Heading>
                    <p class="mt-4 text-pretty">{entry.text}</p>
                </div>
            </article>
        {/each}
    </div>
</section>
