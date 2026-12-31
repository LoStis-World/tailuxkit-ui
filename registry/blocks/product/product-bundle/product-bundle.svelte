<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductBundleItem = {
        name: string;
        detail: string;
        price: number;
        image?: PictureSource;
    };

    export type ProductBundleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        items?: ProductBundleItem[];
        bundlePrice?: number;
        currency?: string;
        separateLabel?: string;
        bundleLabel?: string;
        saveLabel?: string;
        link?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Bundle',
        title = 'Light a whole reading corner',
        items = [
            {
                name: 'Fjord Floor Lamp',
                detail: 'Linen shade, sand',
                price: 329,
            },
            { name: 'Ostra Wall Light', detail: 'Brass arm', price: 149 },
            {
                name: 'Glow Bulb, 3 pack',
                detail: '2700 K, dimmable',
                price: 39,
            },
        ],
        bundlePrice = 449,
        currency = 'EUR',
        separateLabel = 'Bought separately',
        bundleLabel = 'Together',
        saveLabel = 'You save',
        link = { label: 'Add all three to cart', href: '#' },
        class: className,
        ...restProps
    }: ProductBundleProps = $props();

    const money = $derived(
        new Intl.NumberFormat('en', {
            style: 'currency',
            currency,
            maximumFractionDigits: 0,
        }),
    );
    const separate = $derived(items.reduce((sum, item) => sum + item.price, 0));
    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="product-bundle"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div
        class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12 lg:items-center"
    >
        <ul role="list" class="flex flex-col gap-10 sm:flex-row sm:gap-14">
            {#each items as item, i (item.name)}
                <li data-tlxk="product-bundle-item" class="relative flex-1">
                    {#if i > 0}
                        <span
                            aria-hidden="true"
                            class="absolute -top-[2.375rem] left-1/2 z-1 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-foreground font-medium text-background sm:top-[calc(50%-3.5rem)] sm:-left-[2.875rem] sm:translate-x-0"
                        >
                            +
                        </span>
                    {/if}
                    <div
                        class={cn(
                            'min-h-0 aspect-square overflow-clip rounded-[calc(var(--radius)*2)]',
                            tints[i % tints.length],
                        )}
                    >
                        {#if item.image}
                            <Picture
                                box={1}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 12.5}rem, (min-width: 64rem) ${zoom * 16}vw, (min-width: 48rem) ${zoom * 27}vw, ${zoom * 92}vw`}
                                src={item.image}
                                alt=""
                                loading="lazy"
                                class="size-full object-cover"
                            />
                        {/if}
                    </div>
                    <p class="mt-4 leading-snug font-semibold">{item.name}</p>
                    <p class="mt-0.5 text-muted-foreground">{item.detail}</p>
                    <p class="mt-1.5 font-medium tabular-nums">
                        {money.format(item.price)}
                    </p>
                </li>
            {/each}
        </ul>
        <div class="rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-8">
            <dl class="flex flex-col gap-3">
                <div class="flex justify-between">
                    <dt class="text-muted-foreground">{separateLabel}</dt>
                    <dd class="tabular-nums line-through">
                        {money.format(separate)}
                    </dd>
                </div>
                <div class="flex items-baseline justify-between">
                    <dt class="font-medium">{bundleLabel}</dt>
                    <dd
                        class="font-heading text-5xl font-semibold tracking-tight tabular-nums"
                    >
                        {money.format(bundlePrice)}
                    </dd>
                </div>
                <div class="flex justify-between">
                    <dt class="text-muted-foreground">{saveLabel}</dt>
                    <dd
                        class="font-semibold text-[var(--primary-text,var(--primary))] tabular-nums"
                    >
                        {money.format(Math.max(0, separate - bundlePrice))}
                    </dd>
                </div>
            </dl>
            {#if link}
                <Button
                    size="lg"
                    href={link.href}
                    class="mt-7 bg-primary text-primary-foreground hover:bg-primary/85"
                >
                    {link.label}
                </Button>
            {/if}
        </div>
    </div>
</section>
