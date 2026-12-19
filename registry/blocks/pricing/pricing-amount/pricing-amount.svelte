<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingAmountOption = {
        label: string;
        price: string;
        perUnit: string;
        note?: string;
    };

    export type PricingAmountProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        legend?: string;
        period?: string;
        selected?: number;
        options?: PricingAmountOption[];
        features?: string[];
        link?: ActionLink | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Subscription',
        title = 'Pick how much coffee you drink',
        description = 'One plan, sized to your cup count. Change it or pause it from your account at any time.',
        legend = 'Bags per month',
        period = 'a month',
        selected = 1,
        options = [
            { label: '1 bag', price: '€14', perUnit: '€14 per bag' },
            {
                label: '2 bags',
                price: '€26',
                perUnit: '€13 per bag',
                note: 'Most popular',
            },
            { label: '4 bags', price: '€48', perUnit: '€12 per bag' },
            {
                label: '8 bags',
                price: '€88',
                perUnit: '€11 per bag',
                note: 'For offices',
            },
        ],
        features = [
            'Roasted the week it ships',
            'Free shipping',
            'Skip or pause any month',
        ],
        link = { label: 'Start the subscription', href: '#' },
        class: className,
        ...restProps
    }: PricingAmountProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-amount"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 text-center">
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
    <div class="rounded-[calc(var(--radius)*3)] border bg-card p-6 sm:p-10">
        <fieldset
            style:--count={options.length}
            class="grid grid-cols-[repeat(var(--count),minmax(0,1fr))] gap-2"
        >
            <legend class="mb-3 text-sm font-medium">{legend}</legend>
            {#each options as option, i (option.label)}
                <input
                    type="radio"
                    name="{uid}-amount"
                    id="{uid}-{i}"
                    checked={i === selected}
                    class="sr-only"
                />
                <label
                    for="{uid}-{i}"
                    data-tlxk="pricing-amount-option"
                    style:grid-column={i + 1}
                    class="row-start-1 cursor-pointer rounded-[calc(var(--radius)*1.5)] border px-2 py-3 text-center text-sm font-medium transition-colors hover:border-foreground/40 sm:text-base [:checked+&]:border-foreground [:checked+&]:bg-foreground [:checked+&]:text-background [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
                >
                    {option.label}
                </label>
                <div
                    data-tlxk="pricing-amount-price"
                    class="col-span-full row-start-2 mt-8 hidden flex-wrap items-end justify-between gap-4 [:checked+label+&]:flex"
                >
                    <p>
                        <span
                            class="font-heading text-6xl font-semibold tracking-tight tabular-nums"
                        >
                            {option.price}
                        </span>
                        <span class="ms-1 text-muted-foreground">{period}</span>
                    </p>
                    <p class="text-end text-sm text-muted-foreground">
                        {#if option.note}
                            <span
                                class="mb-1 block font-medium text-[var(--primary-text,var(--primary))]"
                            >
                                {option.note}
                            </span>
                        {/if}
                        {option.perUnit}
                    </p>
                </div>
            {/each}
        </fieldset>
        {#if features.length}
            <ul
                role="list"
                class="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t pt-6 text-sm text-muted-foreground"
            >
                {#each features as feature (feature)}
                    <li class="flex items-center gap-2">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-4 text-foreground"
                        >
                            <path d="m5 12 5 5 9-10" />
                        </svg>
                        {feature}
                    </li>
                {/each}
            </ul>
        {/if}
        {#if link}
            <ActionButton
                href={link.href}
                variant={link.variant}
                effect={link.effect ?? 'none'}
                class={cn(
                    'mt-8 h-11 w-full rounded-full px-5 font-semibold',
                    !link.variant &&
                        'bg-primary text-primary-foreground hover:bg-primary/90',
                )}
            >
                {link.label}
            </ActionButton>
        {/if}
    </div>
</section>
