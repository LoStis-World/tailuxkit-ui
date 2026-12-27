<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioUnfoldItem = {
        title: string;
        category?: string;
        year?: string;
        lead?: string;
        text?: string;
        href?: string;
        image?: string;
        alt?: string;
    };

    export type PortfolioUnfoldProps<
        T extends PortfolioUnfoldItem = PortfolioUnfoldItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        items?: T[];
        action?: string;
        media?: Snippet<[item: T, index: number]>;
        content?: Snippet<[item: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends PortfolioUnfoldItem = PortfolioUnfoldItem"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Films',
        title = 'Open one, keep scrolling',
        items = [
            {
                title: 'Last Ferry North',
                category: 'Documentary',
                year: '2026',
                lead: 'Eleven nights on a boat that stops running in spring.',
                text: 'We filmed with two people and one lens. The crew let us stay on the bridge, as long as nobody spoke during docking.',
                href: '#ferry',
            },
            {
                title: 'Paper Round',
                category: 'Short film',
                year: '2025',
                lead: 'A delivery route, a dog and one letter that should not arrive.',
                text: 'Shot in four mornings between five and seven, before the street woke up.',
                href: '#paper',
            },
            {
                title: 'The Glass Harvest',
                category: 'Commercial',
                year: '2024',
                lead: 'Ninety seconds in a greenhouse at minus twelve degrees.',
                text: 'The client asked for summer. We showed what it takes to have tomatoes in January.',
                href: '#glass',
            },
        ] as T[],
        action = 'Watch the film',
        media,
        content,
        class: className,
        ...restProps
    }: PortfolioUnfoldProps<T> = $props();

    const tints = [
        'bg-foreground/16',
        'bg-foreground/10',
        'bg-foreground/13',
        'bg-foreground/19',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-unfold"
    {...restProps}
    class={cn('py-16 sm:py-24', className)}
>
    <div class="mx-auto mb-12 max-w-6xl px-4 sm:px-6">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <div class="border-b">
        {#each items as item, i (i)}
            <details
                data-tlxk="portfolio-unfold-item"
                class="group/unfold border-t [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip open:details-content:h-auto motion-safe:details-content:transition-[height,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-600 motion-safe:details-content:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))]"
            >
                <summary
                    class="grid cursor-pointer list-none items-stretch outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset md:grid-cols-2 [&::-webkit-details-marker]:hidden"
                >
                    <div
                        class="h-48 overflow-clip group-open/unfold:h-[min(60svh,34rem)] motion-safe:transition-[height] motion-safe:duration-600 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] sm:h-56 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {#if media}
                            {@render media(item, i)}
                        {:else if item.image}
                            <img
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn('size-full', tints[i % tints.length])}
                            ></div>
                        {/if}
                    </div>
                    <div
                        class="flex items-end justify-between gap-6 px-4 py-6 sm:px-6 md:px-10 md:py-8"
                    >
                        <div>
                            {#if item.category || item.year}
                                <p
                                    class="mb-2 text-sm text-muted-foreground tabular-nums"
                                >
                                    {[item.category, item.year]
                                        .filter(Boolean)
                                        .join(', ')}
                                </p>
                            {/if}
                            <Heading
                                as="h3"
                                class="mb-0 text-[clamp(1.75rem,1.1rem+2.6vw,3.5rem)]/[1.05]"
                            >
                                {item.title}
                            </Heading>
                        </div>
                        <span
                            aria-hidden="true"
                            class="relative size-11 shrink-0 rounded-full border transition-colors group-hover/unfold:bg-muted before:absolute before:top-1/2 before:left-1/2 before:h-px before:w-4 before:-translate-1/2 before:bg-current after:absolute after:top-1/2 after:left-1/2 after:h-4 after:w-px after:-translate-1/2 after:bg-current group-open/unfold:after:scale-y-0 motion-safe:after:transition-[scale] motion-safe:after:duration-250"
                        ></span>
                    </div>
                </summary>

                <div
                    data-tlxk="portfolio-unfold-content"
                    class="grid gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-2 md:gap-x-20 md:px-10 md:pt-16 md:pb-24"
                >
                    {#if content}
                        {@render content(item, i)}
                    {:else}
                        {#if item.lead}
                            <p
                                class="font-heading text-[clamp(1.375rem,1.1rem+1.1vw,2rem)]/[1.25] font-medium text-pretty"
                            >
                                {item.lead}
                            </p>
                        {/if}
                        <div>
                            {#if item.text}
                                <p
                                    class="max-w-prose text-lg text-pretty text-muted-foreground"
                                >
                                    {item.text}
                                </p>
                            {/if}
                            {#if item.href && action}
                                <a
                                    href={item.href}
                                    class="mt-6 inline-flex min-h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity outline-none hover:opacity-85 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    {action}<span class="sr-only">
                                        : {item.title}
                                    </span>
                                </a>
                            {/if}
                        </div>
                    {/if}
                </div>
            </details>
        {/each}
    </div>
</section>
