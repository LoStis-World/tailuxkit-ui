<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryLabelsWork = {
        title: string;
        artist: string;
        year?: string;
        medium?: string;
        src?: PictureSource;
        alt?: string;
        ratio?: 'portrait' | 'landscape' | 'square';
    };

    export type GalleryLabelsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        works?: GalleryLabelsWork[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Room 2',
        title = 'Harbors at first light',
        description = 'Six photographers, one coast, all taken before seven in the morning.',
        works = [
            {
                title: 'Nets drying',
                artist: 'Mira Halvorsen',
                year: '2024',
                medium: 'Pigment print on cotton paper',
                ratio: 'portrait',
            },
            {
                title: 'The ferry before the ferry',
                artist: 'Jonas Eide',
                year: '2023',
                medium: 'Silver gelatin print',
                ratio: 'landscape',
            },
            {
                title: 'Gull, crate, rope',
                artist: 'Ada Lindqvist',
                year: '2025',
                medium: 'Pigment print',
                ratio: 'square',
            },
            {
                title: 'Low tide, 05:40',
                artist: 'Erik Moen',
                year: '2022',
                medium: 'Chromogenic print',
                ratio: 'landscape',
            },
            {
                title: 'Harbor master',
                artist: 'Sunniva Berg',
                year: '2024',
                medium: 'Pigment print on baryta paper',
                ratio: 'portrait',
            },
        ],
        class: className,
        ...restProps
    }: GalleryLabelsProps = $props();

    const ratios = {
        portrait: 'aspect-[4/5]',
        landscape: 'aspect-[3/2]',
        square: 'aspect-square',
    };
    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-labels"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-16 max-w-2xl">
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

    <ol
        role="list"
        class="grid items-end gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each works as work, i (work.title + work.artist)}
            <li>
                <figure data-tlxk="gallery-labels-work">
                    {#if work.src}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 21.5}rem, (min-width: 64rem) ${zoom * 30}vw, (min-width: 48rem) ${zoom * 45}vw, ${zoom * 92}vw`}
                            src={work.src}
                            alt={work.alt ?? ''}
                            loading="lazy"
                            class={cn(
                                'w-full object-cover shadow-[0_24px_40px_-28px_oklch(0_0_0/0.5)]',
                                ratios[work.ratio ?? 'portrait'],
                            )}
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'w-full',
                                ratios[work.ratio ?? 'portrait'],
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                    <figcaption
                        data-tlxk="gallery-labels-label"
                        class="mt-6 grid gap-0.5 border-l-2 border-primary ps-4"
                    >
                        <span class="leading-snug font-medium">
                            {work.artist}
                        </span>
                        <span class="text-pretty">
                            <cite class="font-heading">
                                {work.title}
                            </cite>{#if work.year}, {work.year}{/if}
                        </span>
                        {#if work.medium}
                            <span class="text-muted-foreground">
                                {work.medium}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ol>
</section>
