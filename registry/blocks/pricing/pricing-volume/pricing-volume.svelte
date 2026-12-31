<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingVolumeBand = {
        range: string;
        price: string;
        saving?: string;
    };

    export type PricingVolumeProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        rangeLabel?: string;
        priceLabel?: string;
        bands?: PricingVolumeBand[];
        footnote?: string;
        link?: ActionLink | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'For offices and cafés',
        title = 'The more you brew, the less each kilo costs',
        description = 'Order any amount each month. The price per kilo drops as your order grows, and applies to the whole order.',
        rangeLabel = 'Monthly order',
        priceLabel = 'Price per kg',
        bands = [
            { range: '1 to 4 kg', price: '€32' },
            { range: '5 to 14 kg', price: '€28', saving: '−12%' },
            { range: '15 to 39 kg', price: '€25', saving: '−22%' },
            { range: '40 kg and more', price: '€22', saving: '−31%' },
        ],
        footnote = 'Prices include VAT and delivery within the EU.',
        link = { label: 'Get a quote for your office', href: '#' },
        effect = 'none',
        class: className,
        ...restProps
    }: PricingVolumeProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-volume"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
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
                        'bg-foreground text-background [--action-fill:color-mix(in_oklab,var(--foreground)_70%,var(--background))] hover:bg-foreground/85',
                )}
            >
                {link.label}
            </ActionButton>
        {/if}
    </div>
    <div>
        <table class="w-full border-separate border-spacing-y-1 text-start">
            <thead>
                <tr class="text-muted-foreground">
                    <th
                        scope="col"
                        class="px-5 pb-2 text-start font-medium sm:px-7"
                    >
                        {rangeLabel}
                    </th>
                    <th
                        scope="col"
                        class="px-5 pb-2 text-end font-medium sm:px-7"
                    >
                        {priceLabel}
                    </th>
                </tr>
            </thead>
            <tbody>
                {#each bands as band, i (band.range)}
                    <tr
                        data-tlxk="pricing-volume-band"
                        style:--i={i + 1}
                        style:--bands={bands.length}
                        class="*:bg-[color-mix(in_oklab,var(--primary)_calc(var(--i)/var(--bands)*28%),transparent)] *:py-5 *:first:rounded-s-2xl *:last:rounded-e-2xl"
                    >
                        <th scope="row" class="ps-5 text-start sm:ps-7">
                            <span class="block font-medium">
                                {band.range}
                            </span>
                        </th>
                        <td class="pe-5 text-end sm:pe-7">
                            <span
                                class="flex flex-wrap items-baseline justify-end gap-x-4"
                            >
                                {#if band.saving}
                                    <span class="font-medium">
                                        {band.saving}
                                    </span>
                                {/if}
                                <span
                                    class="font-heading text-5xl font-semibold tracking-tight tabular-nums"
                                >
                                    {band.price}
                                </span>
                            </span>
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
        {#if footnote}
            <p class="mt-4 text-sm text-muted-foreground">{footnote}</p>
        {/if}
    </div>
</section>
