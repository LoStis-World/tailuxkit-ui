<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductSpecsItem = {
        name: string;
        price: string;
        href: string;
        image?: PictureSource;
        specs: string[];
        badge?: string;
    };

    export type ProductSpecsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        labels?: string[];
        linkLabel?: string;
        products?: ProductSpecsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Compare',
        title = 'Which lamp for which room',
        labels = ['Height', 'Shade', 'Light', 'Dimming', 'Best for'],
        linkLabel = 'View lamp',
        products = [
            {
                name: 'Halde Table Lamp',
                price: '€189',
                href: '#',
                specs: [
                    '42 cm',
                    'Linen, 30 cm',
                    '2700 K, 800 lm',
                    'Touch, 3 steps',
                    'Bedside, desk',
                ],
            },
            {
                name: 'Fjord Floor Lamp',
                price: '€329',
                href: '#',
                badge: 'Bestseller',
                specs: [
                    '158 cm',
                    'Linen, 45 cm',
                    '2700 K, 1500 lm',
                    'Foot switch, stepless',
                    'Reading corner',
                ],
            },
            {
                name: 'Pine Pendant',
                price: '€219',
                href: '#',
                specs: [
                    'Cable 2 m',
                    'Oak, 38 cm',
                    '2700 K, 1100 lm',
                    'With wall dimmer',
                    'Dining table',
                ],
            },
        ],
        class: className,
        ...restProps
    }: ProductSpecsProps = $props();

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="product-specs"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ul
        role="list"
        class="grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-3"
    >
        {#each products as product, i (product.href + product.name)}
            <li
                data-tlxk="product-specs-item"
                class="flex flex-col bg-muted p-3"
            >
                <div
                    class={cn(
                        'relative min-h-0 aspect-4/3 overflow-clip rounded-[calc(var(--radius)*1.75)]',
                        tints[i % tints.length],
                    )}
                >
                    {#if product.image}
                        <Picture
                            box={4 / 3}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 21.5}rem, (min-width: 48rem) ${zoom * 30}vw, ${zoom * 86}vw`}
                            src={product.image}
                            alt=""
                            loading="lazy"
                            class="size-full object-cover"
                        />
                    {/if}
                    {#if product.badge}
                        <span
                            class="absolute top-3 left-3 rounded-full bg-background px-3 py-1 text-sm font-medium"
                        >
                            {product.badge}
                        </span>
                    {/if}
                </div>
                <div class="flex flex-1 flex-col px-3 pt-5 pb-3">
                    <div class="flex items-baseline justify-between gap-3">
                        <Heading
                            as="h3"
                            class="mb-0 text-2xl/snug font-semibold tracking-tight"
                        >
                            {product.name}
                        </Heading>
                        <p class="font-medium tabular-nums">{product.price}</p>
                    </div>
                    <dl
                        class="mt-5 mb-7 divide-y divide-foreground/10 border-y border-foreground/10"
                    >
                        {#each labels as label, l (label)}
                            <div class="flex justify-between gap-4 py-3">
                                <dt class="text-muted-foreground">{label}</dt>
                                <dd class="text-end">
                                    {product.specs[l] ?? '—'}
                                </dd>
                            </div>
                        {/each}
                    </dl>
                    <Button
                        size="lg"
                        href={product.href}
                        class="mt-auto bg-background text-foreground hover:bg-foreground hover:text-background"
                    >
                        {linkLabel}<span class="sr-only">: {product.name}</span>
                    </Button>
                </div>
            </li>
        {/each}
    </ul>
</section>
