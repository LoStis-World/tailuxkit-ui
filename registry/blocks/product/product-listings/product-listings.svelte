<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductListingsLink = { label: string; href: string };

    export type ProductListingsFilter = { label: string; value: string };

    export type ProductListingsItem = {
        name: string;
        price: string;
        href: string;
        meta?: string;
        tag?: string;
        category?: string;
    };

    export type ProductListingsProps<
        T extends ProductListingsItem = ProductListingsItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        filters?: ProductListingsFilter[];
        value?: string;
        filterLabel?: string;
        items?: T[];
        link?: ProductListingsLink | null;
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends ProductListingsItem = ProductListingsItem"
>
    import { cn } from '@/lib/utils.js';
    import { filterTransition } from '@/lib/filter-transition.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        eyebrow = 'Shop',
        title = 'Featured lamps',
        filters = [
            { label: 'All', value: 'all' },
            { label: 'Table', value: 'table' },
            { label: 'Floor', value: 'floor' },
            { label: 'Wall', value: 'wall' },
        ],
        value = $bindable('all'),
        filterLabel = 'Show',
        items = [
            {
                name: 'Halde Table Lamp',
                meta: 'Turned oak, linen shade',
                price: '€189',
                href: '#',
                tag: 'New',
                category: 'table',
            },
            {
                name: 'Fjord Floor Lamp',
                meta: 'Walnut, 152 cm',
                price: '€329',
                href: '#',
                category: 'floor',
            },
            {
                name: 'Ostra Wall Light',
                meta: 'Brushed brass, plug-in',
                price: '€149',
                href: '#',
                category: 'wall',
            },
            {
                name: 'Mira Desk Lamp',
                meta: 'Steel, dims with one touch',
                price: '€119',
                href: '#',
                tag: 'Sale',
                category: 'table',
            },
        ] as T[],
        link = { label: 'View all lamps', href: '#' },
        media,
        class: className,
        ...restProps
    }: ProductListingsProps<T> = $props();

    let list: HTMLUListElement;

    const hide = [
        'group-has-[label:nth-of-type(1)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(2)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(3)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(4)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(5)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(6)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(7)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(8)>input:checked]/filter:hidden',
    ];
</script>

<section
    bind:this={ref}
    {@attach (node) => filterTransition(node, list)}
    data-tlxk="product-listings"
    {...restProps}
    class={cn(
        'group/filter mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div
        class="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
    >
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>

        {#if filters.length > 1}
            <div
                class="-mx-4 -my-1 no-scrollbar max-w-[calc(100%+2rem)] overflow-x-auto px-4 py-1 sm:-mx-6 sm:max-w-[calc(100%+3rem)] sm:px-6 md:-mx-1 md:max-w-[calc(100%+0.5rem)] md:px-1"
            >
                <SegmentedControl
                    class="min-w-max"
                    options={filters.slice(0, hide.length)}
                    label={filterLabel}
                    bind:value
                />
            </div>
        {/if}
    </div>

    <ul
        bind:this={list}
        role="list"
        aria-live="polite"
        class="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-x-5 gap-y-12"
    >
        {#each items as item, i (item.href + item.name)}
            <li
                data-tlxk="product-listings-item"
                class={cn(
                    'group relative flex flex-col',
                    filters.map((filter, k) =>
                        filter.value === 'all' || filter.value === item.category
                            ? ''
                            : hide[k],
                    ),
                )}
            >
                <div
                    style:background-color="oklch({34 + (i % 4) * 5}% 0 0)"
                    class="relative min-h-0 aspect-4/3 overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:size-full [&_img]:object-cover [&_img]:transition-[scale] [&_img]:duration-900 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:[&_img]:scale-104 [&_picture]:contents"
                >
                    {@render media?.(item, i)}
                    {#if item.tag}
                        <span
                            class="absolute top-3 left-3 rounded-full bg-background px-3 py-1 text-sm font-medium text-foreground"
                        >
                            {item.tag}
                        </span>
                    {/if}
                </div>
                <Heading as="h3" class="mt-4 mb-0 text-lg/snug tracking-normal">
                    <a
                        href={item.href}
                        class="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[calc(var(--radius)*2)] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                    >
                        {item.name}
                    </a>
                </Heading>
                {#if item.meta}
                    <p class="mt-1 text-muted-foreground">
                        {item.meta}
                    </p>
                {/if}
                <p class="mt-2 font-semibold text-primary-text">
                    {item.price}
                </p>
            </li>
        {/each}
    </ul>

    {#if link}
        <div class="mt-12 flex justify-center">
            <Button size="lg" href={link.href} class="rounded-full">
                {link.label}
                <span aria-hidden="true">→</span>
            </Button>
        </div>
    {/if}
</section>
