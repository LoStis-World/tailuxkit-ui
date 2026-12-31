<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryLoomItem = {
        title: string;
        text?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type GalleryLoomProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: GalleryLoomItem[];
    };

    const DRAWINGS = [
        '<path fill="#d0d0d0" d="M0 0h900v900H0z"/><path fill="#3a3a3a" d="M450 60 840 450 450 840 60 450z"/><path fill="#9b9b9b" d="M450 210 690 450 450 690 210 450z"/><path fill="#f0f0f0" d="M450 340 560 450 450 560 340 450z"/>',
        '<path fill="#4a4a4a" d="M0 0h900v900H0z"/><circle cx="450" cy="900" r="760" fill="#8c8c8c"/><circle cx="450" cy="900" r="560" fill="#dedede"/><circle cx="450" cy="900" r="360" fill="#5c5c5c"/><circle cx="450" cy="900" r="170" fill="#efefef"/>',
        '<path fill="#e4e4e4" d="M0 0h900v900H0z"/><path fill="#7a7a7a" d="M0 0h300v300H0zM600 0h300v300H600zM300 300h300v300H300zM0 600h300v300H0zM600 600h300v300H600z"/><path fill="#333" d="M300 0h300L450 150zM300 900h300L450 750zM0 300v300l150-150zM900 300v300L750 450z"/>',
    ].map(
        (shapes) =>
            `data:image/svg+xml,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900">${shapes}</svg>`,
            )}`,
    );
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { LoomImage } from '@/components/loom-image';

    let {
        ref = $bindable(null),
        eyebrow = 'Winter collection',
        title = 'Three blankets from one loom',
        description = 'Undyed wool from two farms. Pick a pattern to see it on the loom.',
        items = [
            {
                title: 'Harbor light',
                text: 'A diamond in three grays, 130 by 180 cm.',
                alt: 'Blanket with nested diamonds',
            },
            {
                title: 'Low tide',
                text: 'Half circles like wet sand, 140 by 200 cm.',
                alt: 'Blanket with half circles rising from the lower edge',
            },
            {
                title: 'Net shed',
                text: 'Checks with folded corners, 130 by 180 cm.',
                alt: 'Blanket with checks and small triangles',
            },
        ],
        class: className,
        ...restProps
    }: GalleryLoomProps = $props();

    let active = $state(0);
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-loom"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="grid gap-10 md:grid-cols-2 md:items-center lg:gap-16">
        <LoomImage
            box={1}
            sizes={(zoom) =>
                `(min-width: 80rem) ${zoom * 32.5}rem, (min-width: 48rem) ${zoom * 45}vw, ${zoom * 92}vw`}
            images={items.map(({ image, alt }, i) => ({
                src: image || DRAWINGS[i % DRAWINGS.length],
                alt: alt ?? '',
            }))}
            index={Math.min(active, items.length - 1)}
            class="aspect-square w-full rounded-[calc(var(--radius)*2.5)]"
        />
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            <ul role="list" class="mt-8 divide-y border-y">
                {#each items as item, i (i)}
                    <li>
                        <button
                            type="button"
                            aria-pressed={i === active}
                            onclick={() => (active = i)}
                            class="group/pick flex w-full cursor-pointer items-center gap-4 rounded-sm py-5 text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 before:size-3 before:shrink-0 before:rounded-full before:border before:border-muted-foreground before:transition-colors aria-pressed:before:border-primary aria-pressed:before:bg-primary"
                        >
                            <span>
                                <span
                                    class="block font-heading text-xl/snug font-medium text-muted-foreground transition-colors duration-300 group-hover/pick:text-foreground group-aria-pressed/pick:text-foreground"
                                >
                                    {item.title}
                                </span>
                                {#if item.text}
                                    <span
                                        class="block text-pretty text-muted-foreground"
                                    >
                                        {item.text}
                                    </span>
                                {/if}
                            </span>
                        </button>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</section>
