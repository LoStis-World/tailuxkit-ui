<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductExtrasOption = {
        value: string;
        label: string;
        detail?: string;
        price: number;
        selected?: boolean;
    };

    export type ProductExtrasProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        product?: {
            name: string;
            detail?: string;
            price: number;
            image?: PictureSource;
        };
        deliveries?: ProductExtrasOption[];
        extras?: ProductExtrasOption[];
        currency?: string;
        deliveryLegend?: string;
        extrasLegend?: string;
        freeLabel?: string;
        addedLabel?: string;
        totalLabel?: string;
        note?: string;
        deliveryName?: string;
        extrasName?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        processing?: boolean;
        submitLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import * as Field from '@/components/ui/field';
    import { ChoiceCard } from '@/components/choice-card';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Almost yours',
        title = 'How should it arrive?',
        product = {
            name: 'Fjord Floor Lamp',
            detail: 'Linen shade, sand',
            price: 329,
        },
        deliveries = [
            {
                value: 'standard',
                label: 'Standard',
                detail: 'Arrives in 3 to 5 days',
                price: 0,
            },
            {
                value: 'express',
                label: 'Express',
                detail: 'Arrives the next working day',
                price: 12,
                selected: true,
            },
            {
                value: 'pickup',
                label: 'Pick up',
                detail: 'Ready in the shop in 2 hours',
                price: 0,
            },
        ],
        extras = [
            {
                value: 'warranty',
                label: 'Extended warranty',
                detail: 'Two more years of free repairs',
                price: 49,
                selected: true,
            },
            {
                value: 'bulbs',
                label: 'Glow Bulb, 3 pack',
                detail: '2700 K, dimmable',
                price: 39,
            },
            {
                value: 'assembly',
                label: 'Assembly',
                detail: 'We put it together in your room',
                price: 25,
            },
            {
                value: 'gift-wrap',
                label: 'Gift wrap',
                detail: 'With a handwritten card',
                price: 6,
            },
        ],
        currency = 'EUR',
        deliveryLegend = 'Delivery',
        extrasLegend = 'Extras',
        freeLabel = 'Free',
        addedLabel = 'Delivery and extras',
        totalLabel = 'Total',
        note = 'Prices include VAT.',
        deliveryName = 'delivery',
        extrasName = 'extras[]',
        action = '#',
        method = 'post',
        onsubmit,
        processing = false,
        submitLabel = 'Continue to checkout',
        class: className,
        ...restProps
    }: ProductExtrasProps = $props();

    let delivery = $derived(
        (deliveries.find((option) => option.selected) ?? deliveries[0])?.value,
    );

    const money = $derived(
        new Intl.NumberFormat('en', {
            style: 'currency',
            currency,
            maximumFractionDigits: 0,
        }),
    );
    const symbol = $derived(money.format(0).replace('0', ''));
</script>

{#snippet option({ label, detail, price }: ProductExtrasOption)}
    <Field.Title class="w-full justify-between text-base">
        {label}
        <span class="tabular-nums">
            {price ? money.format(price) : freeLabel}
        </span>
    </Field.Title>
    {#if detail}
        <Field.Description class="text-base">{detail}</Field.Description>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="product-extras"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <form
        {action}
        {method}
        {onsubmit}
        style:--symbol="'{symbol}'"
        style:counter-reset="added 0 total {product.price}"
        class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start [&_:checked]:[counter-increment:added_var(--price)_total_var(--price)]"
    >
        <div class="flex min-w-0 flex-col gap-10">
            {#if deliveries.length}
                <Field.Set class="block">
                    <Field.Legend
                        variant="label"
                        class="mb-4 data-[variant=label]:text-lg"
                    >
                        {deliveryLegend}
                    </Field.Legend>
                    <div class="grid gap-3 sm:grid-cols-3">
                        {#each deliveries as item (item.value)}
                            <ChoiceCard
                                name={deliveryName}
                                value={item.value}
                                bind:group={delivery}
                                style="--price: {item.price}"
                            >
                                {@render option(item)}
                            </ChoiceCard>
                        {/each}
                    </div>
                </Field.Set>
            {/if}
            {#if extras.length}
                <Field.Set class="block">
                    <Field.Legend
                        variant="label"
                        class="mb-4 data-[variant=label]:text-lg"
                    >
                        {extrasLegend}
                    </Field.Legend>
                    <div class="grid gap-3 sm:grid-cols-2">
                        {#each extras as item (item.value)}
                            <ChoiceCard
                                type="checkbox"
                                name={extrasName}
                                value={item.value}
                                checked={item.selected}
                                style="--price: {item.price}"
                            >
                                {@render option(item)}
                            </ChoiceCard>
                        {/each}
                    </div>
                </Field.Set>
            {/if}
        </div>
        <div
            data-tlxk="product-extras-summary"
            class="rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-8"
        >
            {#if product.image}
                <Picture
                    box={4 / 3}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 18}rem, (min-width: 64rem) ${zoom * 29}vw, ${zoom * 86}vw`}
                    src={product.image}
                    alt=""
                    loading="lazy"
                    class="mb-5 aspect-[4/3] w-full rounded-[calc(var(--radius)*1.5)] object-cover"
                />
            {/if}
            <dl class="flex flex-col gap-3">
                <div class="flex justify-between gap-4">
                    <dt>
                        <span class="font-medium">{product.name}</span>
                        {#if product.detail}
                            <span class="block text-muted-foreground">
                                {product.detail}
                            </span>
                        {/if}
                    </dt>
                    <dd class="tabular-nums">{money.format(product.price)}</dd>
                </div>
                <div class="flex justify-between gap-4">
                    <dt class="text-muted-foreground">{addedLabel}</dt>
                    <dd
                        data-tlxk="product-extras-added"
                        class="tabular-nums before:content-[var(--symbol)_counter(added)]"
                    ></dd>
                </div>
                <div
                    class="mt-1 flex items-baseline justify-between gap-4 border-t border-foreground/12 pt-5"
                >
                    <dt class="font-medium">{totalLabel}</dt>
                    <dd
                        data-tlxk="product-extras-total"
                        class="font-heading text-4xl font-semibold tracking-tight tabular-nums before:content-[var(--symbol)_counter(total)]"
                    ></dd>
                </div>
            </dl>
            <Button
                size="lg"
                type="submit"
                disabled={processing}
                class="mt-7 w-full"
            >
                {submitLabel}
            </Button>
            {#if note}
                <p class="mt-4 text-center text-muted-foreground">
                    {note}
                </p>
            {/if}
        </div>
    </form>
</section>
