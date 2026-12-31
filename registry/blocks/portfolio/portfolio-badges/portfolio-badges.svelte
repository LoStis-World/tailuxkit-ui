<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioBadgesItem = {
        title: string;
        category?: string;
        year?: string;
        href: string;
        image?: PictureSource;
        alt?: string;
    };

    export type PortfolioBadgesProps<
        T extends PortfolioBadgesItem = PortfolioBadgesItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends PortfolioBadgesItem = PortfolioBadgesItem"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';
    import { imageColor } from '@/lib/image-color.js';

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Six labels we are proud of',
        description = 'Packaging and print for small food makers. Every tag leads to the full story.',
        items = [
            {
                title: 'Rye & Daughter',
                category: 'Bread bags',
                year: '2026',
                href: '#rye',
            },
            {
                title: 'Kettle Lane',
                category: 'Tea tins',
                year: '2026',
                href: '#kettle',
            },
            {
                title: 'Low Tide',
                category: 'Canned fish',
                year: '2025',
                href: '#tide',
            },
            {
                title: 'Orchard 9',
                category: 'Cider labels',
                year: '2025',
                href: '#orchard',
            },
            {
                title: 'Hen House',
                category: 'Egg cartons',
                year: '2024',
                href: '#hen',
            },
            {
                title: 'Salt Yard',
                category: 'Gift boxes',
                year: '2024',
                href: '#salt',
            },
        ] as T[],
        media,
        class: className,
        ...restProps
    }: PortfolioBadgesProps<T> = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-badges"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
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
        class="mt-12 grid grid-cols-1 sm:mt-16 gap-x-6 gap-y-12 min-[30rem]:grid-cols-2 lg:grid-cols-3 lg:gap-x-10"
    >
        {#each items as item, i (i)}
            <li
                data-tlxk="portfolio-badges-item"
                {@attach imageColor}
                class="mx-auto w-full max-w-80 origin-top [--swing:2.5deg] even:[--swing:-2.5deg] motion-safe:transition-[rotate] motion-safe:duration-1000 motion-safe:ease-[linear(0,0.35_8%,1.12_22%,1.28_29%,0.92_46%,0.88_52%,1.03_70%,1)] motion-safe:has-focus-visible:rotate-(--swing) [@media(hover:hover)]:motion-safe:hover:rotate-(--swing)"
            >
                <div
                    aria-hidden="true"
                    class="relative z-10 mx-auto h-16 w-7 bg-(--strap,var(--image-color,var(--primary))) after:absolute after:top-full after:left-1/2 after:h-7 after:w-4 after:-translate-x-1/2 after:-translate-y-2 after:rounded-sm after:border after:border-foreground/25 after:bg-muted"
                ></div>
                <div
                    class="relative grid rounded-[calc(var(--radius)*2.25)] border bg-card p-3 pt-9 shadow-sm has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                >
                    <div
                        class="aspect-4/5 overflow-clip col-start-1 row-start-1 rounded-[calc(var(--radius)*1.25)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {#if media}
                            {@render media(item, i)}
                        {:else if item.image}
                            <Picture
                                box={4 / 5}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 18.5}rem, (min-width: 64rem) ${zoom * 27}vw, (min-width: 48rem) ${zoom * 39}vw, ${zoom * 76}vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class="size-full bg-foreground/10"
                            ></div>
                        {/if}
                    </div>
                    <div
                        class="z-1 m-3 self-end justify-self-start col-start-1 row-start-1 rounded-[calc(var(--radius)*0.75)] bg-background px-3.5 py-2.5 text-foreground shadow-sm"
                    >
                        <Heading as="h3" class="mb-0 text-lg/tight">
                            <a
                                href={item.href}
                                class="outline-none after:absolute after:inset-0"
                            >
                                {item.title}
                            </a>
                        </Heading>
                        {#if item.category || item.year}
                            <p
                                class="mt-0.5 text-sm text-muted-foreground tabular-nums"
                            >
                                {[item.category, item.year]
                                    .filter(Boolean)
                                    .join(', ')}
                            </p>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
