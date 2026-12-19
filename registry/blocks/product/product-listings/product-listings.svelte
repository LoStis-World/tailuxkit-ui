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
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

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
</script>

<section
    bind:this={ref}
    data-tlxk="product-listings"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
    >
        <div>
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-primary-text">
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>

        {#if filters.length > 1}
            <fieldset class="flex flex-wrap gap-2">
                <legend class="sr-only">{filterLabel}</legend>
                {#each filters as filter (filter.value)}
                    <label
                        data-tlxk="product-listings-filter"
                        class="relative cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-muted has-checked:border-transparent has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                    >
                        <input
                            type="radio"
                            name="{uid}-filter"
                            value={filter.value}
                            bind:group={value}
                            class="sr-only"
                        />
                        {filter.label}
                    </label>
                {/each}
            </fieldset>
        {/if}
    </div>

    <ul
        aria-live="polite"
        class="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-x-5 gap-y-8"
    >
        {#each items as item, i (item.href + item.name)}
            <li
                hidden={value !== 'all' && item.category !== value}
                data-tlxk="product-listings-item"
                class="group relative flex flex-col"
            >
                <div
                    style:background-color="oklch({34 + (i % 4) * 5}% 0 0)"
                    class="relative aspect-4/3 overflow-clip rounded-[calc(var(--radius)*1.5)] [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105 [&_picture]:contents"
                >
                    {@render media?.(item, i)}
                    {#if item.tag}
                        <span
                            class="absolute top-3 left-3 rounded-full bg-background px-2.5 py-0.5 text-xs font-medium text-foreground"
                        >
                            {item.tag}
                        </span>
                    {/if}
                </div>
                <Heading
                    as="h3"
                    class="mt-4 mb-0 text-base/snug tracking-normal"
                >
                    <a
                        href={item.href}
                        class="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[calc(var(--radius)*1.5)] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                    >
                        {item.name}
                    </a>
                </Heading>
                {#if item.meta}
                    <p class="mt-1 text-sm text-muted-foreground">
                        {item.meta}
                    </p>
                {/if}
                <p class="mt-2 text-lg font-semibold text-primary-text">
                    {item.price}
                </p>
            </li>
        {/each}
    </ul>

    {#if link}
        <div class="mt-12 flex justify-center">
            <Button href={link.href} size="lg" class="rounded-full">
                {link.label}
                <span aria-hidden="true">→</span>
            </Button>
        </div>
    {/if}
</section>
