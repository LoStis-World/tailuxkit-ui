<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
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
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if link}
            <ActionButton
                href={link.href}
                variant={link.variant}
                effect={link.effect ?? 'none'}
                class={cn(
                    'mt-8 h-10 rounded-full px-5 font-semibold',
                    !link.variant &&
                        'bg-foreground text-background hover:bg-foreground/85',
                )}
            >
                {link.label}
            </ActionButton>
        {/if}
    </div>
    <div>
        <table class="w-full text-start">
            <thead>
                <tr class="border-b text-sm text-muted-foreground">
                    <th scope="col" class="py-3 text-start font-medium">
                        {rangeLabel}
                    </th>
                    <th scope="col" class="py-3 text-end font-medium">
                        {priceLabel}
                    </th>
                </tr>
            </thead>
            <tbody>
                {#each bands as band, i (band.range)}
                    <tr data-tlxk="pricing-volume-band" class="border-b">
                        <th
                            scope="row"
                            class="py-5 text-start text-lg font-medium"
                        >
                            <span class="flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    class="flex items-end gap-0.5"
                                >
                                    {#each { length: bands.length } as _, bar (bar)}
                                        <span
                                            style:height="{(bar + 1) * 4}px"
                                            class={cn(
                                                'w-1 rounded-full',
                                                bar <= i
                                                    ? 'bg-primary'
                                                    : 'bg-foreground/15',
                                            )}
                                        ></span>
                                    {/each}
                                </span>
                                {band.range}
                            </span>
                        </th>
                        <td class="py-5 text-end">
                            {#if band.saving}
                                <span
                                    class="me-3 rounded-full bg-primary/12 px-2 py-0.5 text-xs font-semibold text-[var(--primary-text,var(--primary))]"
                                >
                                    {band.saving}
                                </span>
                            {/if}
                            <span
                                class="font-heading text-3xl font-semibold tracking-tight tabular-nums"
                            >
                                {band.price}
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
