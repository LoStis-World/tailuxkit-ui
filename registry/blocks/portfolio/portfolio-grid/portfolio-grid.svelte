<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioCase = {
        title: string;
        href: string;
        tags?: string[];
        image?: string;
        alt?: string;
        color?: string;
    };

    export type PortfolioGridProps<T extends PortfolioCase = PortfolioCase> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            cases?: T[];
            link?: { label: string; href: string } | null;
            media?: Snippet<[item: T, index: number]>;
            labels?: boolean;
        };
</script>

<script lang="ts" generics="T extends PortfolioCase = PortfolioCase">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Work',
        title = 'Recent projects',
        description = 'Identities, packaging and websites for companies that make physical things.',
        cases = [
            {
                title: 'Harbour Coffee',
                href: '#',
                tags: ['Identity', 'Packaging'],
            },
            { title: 'Kettle & Co', href: '#', tags: ['Packaging'] },
            {
                title: 'Field Notes Archive',
                href: '#',
                tags: ['Website', 'Search'],
            },
            { title: 'Alma Ceramics', href: '#', tags: ['Signage'] },
            {
                title: 'Northern Lines',
                href: '#',
                tags: ['Identity', 'Website'],
            },
        ] as T[],
        link = { label: 'All projects', href: '#' },
        media,
        labels = false,
        class: className,
        ...restProps
    }: PortfolioGridProps<T> = $props();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-grid"
    data-labels={labels || undefined}
    {...restProps}
    class={cn(
        'group/portfolio mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="flex flex-wrap items-end justify-between gap-6">
        <div class="max-w-2xl">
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
        {#if link}
            <a
                href={link.href}
                class="text-sm font-medium underline-offset-4 hover:underline"
            >
                {link.label}
                <span aria-hidden="true">→</span>
            </a>
        {/if}
    </div>

    <ul role="list" class="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-6">
        {#each cases as item, i (item.href + item.title)}
            <li
                style:--label={item.color}
                class="group relative group-data-[labels]/portfolio:grid md:col-span-3 md:[&:nth-child(5n+3)]:col-span-2 md:[&:nth-child(5n+4)]:col-span-2 md:[&:nth-child(5n+5)]:col-span-2"
            >
                <div
                    class="aspect-4/3 overflow-clip group-data-[labels]/portfolio:[grid-area:1/1] rounded-[calc(var(--radius)*1.5)] bg-muted *:transition-transform *:duration-700 *:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] group-hover:*:scale-[1.03] motion-reduce:*:transition-none [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if media}
                        <div class="size-full">{@render media(item, i)}</div>
                    {:else if item.image}
                        <img
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            class="size-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn('size-full', tints[i % tints.length])}
                        ></div>
                    {/if}
                </div>
                <div
                    class="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 group-data-[labels]/portfolio:m-4 group-data-[labels]/portfolio:max-w-[calc(100%-2rem)] group-data-[labels]/portfolio:gap-x-2 group-data-[labels]/portfolio:self-start group-data-[labels]/portfolio:justify-self-start group-data-[labels]/portfolio:rounded-full group-data-[labels]/portfolio:bg-(--label,var(--foreground)) group-data-[labels]/portfolio:px-3.5 group-data-[labels]/portfolio:py-1.5 group-data-[labels]/portfolio:[grid-area:1/1] group-data-[labels]/portfolio:[color:oklch(from_var(--label,var(--foreground))_clamp(0,(0.565-l)*1000,1)_0_0)] group-data-[labels]/portfolio:*:text-sm group-data-[labels]/portfolio:*:text-current [@media(hover:hover)]:group-data-[labels]/portfolio:opacity-0 [@media(hover:hover)]:group-data-[labels]/portfolio:group-hover:opacity-100 [@media(hover:hover)]:group-data-[labels]/portfolio:group-has-focus-visible:opacity-100 motion-safe:transition-[opacity,translate] motion-safe:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:[@media(hover:hover)]:group-data-[labels]/portfolio:translate-y-1 motion-safe:[@media(hover:hover)]:group-data-[labels]/portfolio:group-hover:translate-y-0 motion-safe:[@media(hover:hover)]:group-data-[labels]/portfolio:group-has-focus-visible:translate-y-0"
                >
                    <Heading as="h3" class="mb-0 text-lg font-semibold">
                        <a
                            href={item.href}
                            class="static outline-none after:absolute after:inset-0 after:rounded-[calc(var(--radius)*1.5)] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                        >
                            {item.title}
                        </a>
                    </Heading>
                    {#if item.tags?.length}
                        <p
                            class="text-sm text-muted-foreground group-data-[labels]/portfolio:text-current"
                        >
                            {item.tags.join(' · ')}
                        </p>
                    {/if}
                </div>
            </li>
        {/each}
    </ul>
</section>
