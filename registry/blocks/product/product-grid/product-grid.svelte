<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductGridItem = {
        name: string;
        price: string;
        href: string;
        tag?: string;
        colors?: string[];
        image?: PictureSource;
        alt?: string;
    };

    export type ProductGridProps<T extends ProductGridItem = ProductGridItem> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            products?: T[];
            media?: Snippet<[item: T, index: number]>;
            colorsLabel?: string;
        };
</script>

<script lang="ts" generics="T extends ProductGridItem = ProductGridItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Shop',
        title = 'Lamps for every room',
        description = 'Hand-turned bases, linen shades and warm light that dims with one touch.',
        products = [
            {
                name: 'Halde Table Lamp',
                price: '€189',
                href: '#',
                tag: 'New',
                colors: [
                    'oklch(0.32 0.02 60)',
                    'oklch(0.85 0.03 80)',
                    'oklch(0.7 0.02 250)',
                ],
            },
            {
                name: 'Fjord Floor Lamp',
                price: '€329',
                href: '#',
                colors: ['oklch(0.32 0.02 60)', 'oklch(0.85 0.03 80)'],
            },
            {
                name: 'Ostra Wall Light',
                price: '€149',
                href: '#',
                colors: ['oklch(0.62 0.12 45)', 'oklch(0.85 0.03 80)'],
            },
            {
                name: 'Pine Pendant',
                price: '€219',
                href: '#',
                tag: 'Sale',
                colors: ['oklch(0.32 0.02 60)'],
            },
        ] as T[],
        colorsLabel = 'colors',
        media,
        class: className,
        ...restProps
    }: ProductGridProps<T> = $props();

    const tints = ['bg-foreground/10', 'bg-foreground/16'];
</script>

<section
    bind:this={ref}
    data-tlxk="product-grid"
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
        class="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4"
    >
        {#each products as product, i (product.href + product.name)}
            <li>
                <article
                    class="group relative rounded-[calc(var(--radius)*2)] outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring"
                >
                    <div
                        class="relative min-h-0 aspect-4/5 overflow-clip rounded-[calc(var(--radius)*2)] bg-muted"
                    >
                        {#if media}
                            <div
                                class="size-full transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104 motion-reduce:transition-none [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                            >
                                {@render media(product, i)}
                            </div>
                        {:else if product.image}
                            <Picture
                                box={4 / 5}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 16.25}rem, (min-width: 64rem) ${zoom * 23}vw, ${zoom * 46}vw`}
                                src={product.image}
                                alt={product.alt ?? ''}
                                loading="lazy"
                                class="size-full object-cover transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104 motion-reduce:transition-none"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn('size-full', tints[i % tints.length])}
                            ></div>
                        {/if}
                        {#if product.tag}
                            <span
                                class="absolute top-3 left-3 rounded-full bg-background px-3 py-1 text-sm font-medium"
                            >
                                {product.tag}
                            </span>
                        {/if}
                    </div>
                    <div
                        class="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"
                    >
                        <Heading
                            as="h3"
                            class="mb-0 text-lg/snug font-semibold max-sm:text-base/snug"
                        >
                            <a
                                href={product.href}
                                class="static outline-none after:absolute after:inset-0"
                            >
                                {product.name}
                            </a>
                        </Heading>
                        <p class="shrink-0 font-medium tabular-nums">
                            {product.price}
                        </p>
                    </div>
                    {#if product.colors && product.colors.length > 0}
                        <p class="mt-2 flex items-center gap-1.5">
                            {#each product.colors as color, c (c)}
                                <span
                                    aria-hidden="true"
                                    class="size-4.5 rounded-full ring-1 ring-foreground/15"
                                    style:background-color={color}
                                ></span>
                            {/each}
                            <span class="sr-only">
                                {product.colors.length}
                                {colorsLabel}
                            </span>
                        </p>
                    {/if}
                </article>
            </li>
        {/each}
    </ul>
</section>
