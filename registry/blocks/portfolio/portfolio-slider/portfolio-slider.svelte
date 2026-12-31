<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioSliderItem = {
        title: string;
        place?: string;
        description?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type PortfolioSliderProps<
        T extends PortfolioSliderItem = PortfolioSliderItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        items?: T[];
        action?: string;
        label?: string;
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends PortfolioSliderItem = PortfolioSliderItem"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as Carousel from '@/components/carousel';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Gardens',
        title = 'Five gardens, five soils',
        items = [
            {
                title: 'Gravel court',
                place: 'Town house, north side',
                description:
                    'Ferns and moss between old paving stones. It needs water twice a year.',
                href: '#gravel',
            },
            {
                title: 'The long border',
                place: 'Farmhouse, clay soil',
                description:
                    'Forty meters of perennials that are cut back once, in February.',
                href: '#border',
            },
            {
                title: 'Roof meadow',
                place: 'Office, sixth floor',
                description:
                    'Twelve centimeters of soil, wild thyme and a bench out of the wind.',
                href: '#roof',
            },
            {
                title: 'Kitchen plot',
                place: 'Restaurant, walled yard',
                description:
                    'Nine raised beds, planned around what the chef cooks in autumn.',
                href: '#kitchen',
            },
            {
                title: 'Salt garden',
                place: 'Summer house, dune edge',
                description:
                    'Only plants that were already growing within a kilometer.',
                href: '#salt',
            },
        ] as T[],
        action = 'See the garden',
        label = 'Projects',
        media,
        class: className,
        ...restProps
    }: PortfolioSliderProps<T> = $props();

    const control =
        'grid size-12 place-items-center rounded-full border bg-background text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40';
</script>

{#snippet arrow(path: string)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4"
    >
        <path d={path} />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="portfolio-slider"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <div class="mx-auto max-w-2xl px-4 text-center sm:px-6">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <Carousel.Root
        {label}
        loop
        align="center"
        gap="1rem"
        class="mt-12 sm:mt-16"
    >
        <Carousel.Content class="py-2">
            {#each items as item, i (i)}
                <Carousel.Item
                    class="view-progress basis-[78%] [--view-progress-axis:x] sm:basis-[54%] lg:basis-[38%]"
                >
                    <article class="flex h-full flex-col text-center">
                        <div
                            class="relative aspect-4/3 shrink-0 overflow-clip rounded-[calc(var(--radius)*2.5)] motion-safe:supports-[animation-timeline:view()]:scale-[calc(1-max(var(--view-progress)-0.5,0.5-var(--view-progress))*0.36)] motion-safe:supports-[animation-timeline:view()]:opacity-[calc(1-max(var(--view-progress)-0.5,0.5-var(--view-progress))*1.1)] [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {#if media}
                                {@render media(item, i)}
                            {:else if item.image}
                                <Picture
                                    box={4 / 3}
                                    sizes={(zoom) =>
                                        `(min-width: 64rem) ${zoom * 39}vw, (min-width: 48rem) ${zoom * 55}vw, ${zoom * 78}vw`}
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
                            class="mx-auto max-w-sm pt-6 motion-safe:supports-[animation-timeline:view()]:opacity-[clamp(0,calc(1.4-max(var(--view-progress)-0.5,0.5-var(--view-progress))*7),1)] motion-safe:supports-[animation-timeline:view()]:focus-within:opacity-100"
                        >
                            {#if item.place}
                                <p class="mb-1 text-muted-foreground">
                                    {item.place}
                                </p>
                            {/if}
                            <Heading as="h3" class="mb-0">{item.title}</Heading>
                            {#if item.description}
                                <p
                                    class="mt-3 text-pretty text-muted-foreground"
                                >
                                    {item.description}
                                </p>
                            {/if}
                            {#if item.href && action}
                                <a
                                    href={item.href}
                                    class="mt-4 inline-flex min-h-11 items-center rounded-sm font-medium underline decoration-foreground/30 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    {action}<span class="sr-only">
                                        : {item.title}
                                    </span>
                                </a>
                            {/if}
                        </div>
                    </article>
                </Carousel.Item>
            {/each}
        </Carousel.Content>

        <div class="mt-10 flex justify-center gap-3">
            <Carousel.Previous>
                {#snippet child({ props })}
                    <button {...props} class={control}>
                        {@render arrow('m15 18-6-6 6-6')}
                    </button>
                {/snippet}
            </Carousel.Previous>
            <Carousel.Next>
                {#snippet child({ props })}
                    <button {...props} class={control}>
                        {@render arrow('m9 18 6-6-6-6')}
                    </button>
                {/snippet}
            </Carousel.Next>
        </div>
    </Carousel.Root>
</section>
