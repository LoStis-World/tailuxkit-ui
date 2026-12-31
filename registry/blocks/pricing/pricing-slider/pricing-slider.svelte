<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingSliderBand = {
        upTo?: number;
        price: number;
    };

    export type PricingSliderProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        label?: string;
        value?: number;
        min?: number;
        max?: number;
        step?: number;
        bands?: PricingSliderBand[];
        currency?: string;
        period?: string;
        rangeLabel?: string;
        priceLabel?: string;
        amountLabel?: string;
        averageLabel?: string;
        link?: ActionLink | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { RangeSlider } from '@/components/range-slider';

    let {
        ref = $bindable(null),
        eyebrow = 'Pay for what you send',
        title = 'Work out your price',
        description = 'The more you send, the less each further parcel costs.',
        label = 'Parcels a month',
        value = $bindable(320),
        min = 10,
        max = 1000,
        step = 10,
        bands = [
            { upTo: 50, price: 0.9 },
            { upTo: 200, price: 0.7 },
            { upTo: 500, price: 0.5 },
            { price: 0.3 },
        ],
        currency = 'EUR',
        period = 'a month',
        rangeLabel = 'Parcels',
        priceLabel = 'Each',
        amountLabel = 'Amount',
        averageLabel = '{price} each on average',
        link = { label: 'Start sending', href: '#' },
        effect = 'none',
        class: className,
        ...restProps
    }: PricingSliderProps = $props();

    const rows = $derived(
        bands.map((band, i) => {
            const from = bands[i - 1]?.upTo ?? 0;
            const last = i === bands.length - 1;
            const to = last ? Infinity : (band.upTo ?? from);
            const count = Math.max(0, Math.min(value, to) - from);

            return {
                range: last ? `${from + 1}+` : `${from + 1}–${to}`,
                price: band.price,
                count,
                share: last
                    ? count / Math.max(1, max - from)
                    : count / Math.max(1, to - from),
            };
        }),
    );
    const total = $derived(
        rows.reduce((sum, row) => sum + row.count * row.price, 0),
    );
    const money = $derived(
        new Intl.NumberFormat('en', { style: 'currency', currency }),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-slider"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 max-w-2xl">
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
    <RangeSlider {label} bind:value {min} {max} {step} class="h-16 text-base" />
    <div
        class="mt-10 grid items-end gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-16"
    >
        <div>
            <output class="block">
                <span
                    data-tlxk="pricing-slider-total"
                    class="block font-heading text-7xl font-semibold tracking-tighter tabular-nums sm:text-8xl"
                >
                    {money.format(total)}
                </span>
                <span class="mt-2 block text-muted-foreground">
                    {period}
                </span>
            </output>
            {#if averageLabel}
                <p class="text-muted-foreground tabular-nums">
                    {averageLabel.replace(
                        '{price}',
                        money.format(total / Math.max(1, value)),
                    )}
                </p>
            {/if}
            {#if link}
                <ActionButton
                    size="lg"
                    href={link.href}
                    variant={link.variant}
                    effect={link.effect ?? effect}
                    class={cn(
                        'mt-8 rounded-full font-semibold',
                        !link.variant &&
                            'bg-primary text-primary-foreground hover:bg-primary/90',
                    )}
                >
                    {link.label}
                </ActionButton>
            {/if}
        </div>
        <table class="w-full tabular-nums">
            <thead class="text-muted-foreground">
                <tr>
                    <th scope="col" class="pb-3 text-start font-medium">
                        {rangeLabel}
                    </th>
                    <th scope="col" class="pb-3 text-end font-medium">
                        {priceLabel}
                    </th>
                    <th scope="col" class="w-2/5 pb-3 text-end font-medium">
                        {amountLabel}
                    </th>
                </tr>
            </thead>
            <tbody>
                {#each rows as row (row.range)}
                    <tr
                        data-tlxk="pricing-slider-band"
                        data-empty={row.count === 0 || undefined}
                        style:--share={row.share}
                        class="bg-[linear-gradient(var(--primary)_0_0),linear-gradient(var(--border)_0_0)] bg-size-[calc(var(--share)*100%)_3px,100%_1px] bg-no-repeat data-empty:text-muted-foreground"
                    >
                        <th scope="row" class="py-4 text-start font-medium">
                            {row.range}
                        </th>
                        <td class="py-4 text-end">
                            {money.format(row.price)}
                        </td>
                        <td class="py-4 text-end">
                            {money.format(row.count * row.price)}
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</section>
