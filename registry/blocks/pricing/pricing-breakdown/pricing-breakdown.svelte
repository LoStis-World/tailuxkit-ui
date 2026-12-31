<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingBreakdownPart = {
        label: string;
        amount: number;
        note?: string;
    };

    export type PricingBreakdownProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        unit?: string;
        currency?: string;
        parts?: PricingBreakdownPart[];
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
        eyebrow = 'Open prices',
        title = 'Where your money goes',
        description = 'We publish what every part of a bag costs us, and change the price only when one of these numbers changes.',
        unit = 'for a 500 g bag',
        currency = 'EUR',
        parts = [
            {
                label: 'Green coffee',
                amount: 6.4,
                note: 'Paid to the growers before harvest',
            },
            {
                label: 'Wages',
                amount: 4.2,
                note: 'Five people in the roastery',
            },
            {
                label: 'Bag and shipping',
                amount: 3.3,
                note: 'Paper bag, sent by bike in town',
            },
            {
                label: 'Rent and gas',
                amount: 2.5,
                note: 'One roaster, one old mill',
            },
            {
                label: 'What we keep',
                amount: 1.6,
                note: 'For the next roaster',
            },
        ],
        link = { label: 'Order a bag', href: '#' },
        effect = 'none',
        class: className,
        ...restProps
    }: PricingBreakdownProps = $props();

    const money = $derived(
        new Intl.NumberFormat('en', { style: 'currency', currency }),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-breakdown"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-20',
        className,
    )}
>
    <div class="flex flex-col items-start">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <p class="mt-10 lg:mt-auto lg:pt-12">
            <span
                data-tlxk="pricing-breakdown-total"
                class="block font-heading text-7xl font-semibold tracking-tighter tabular-nums sm:text-9xl"
            >
                {money.format(
                    parts.reduce((sum, part) => sum + part.amount, 0),
                )}
            </span>
            {#if unit}
                <span class="mt-2 block text-muted-foreground">{unit}</span>
            {/if}
        </p>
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
    <ul
        role="list"
        style:--parts={Math.max(1, parts.length - 1)}
        class="flex min-h-144 flex-col gap-1"
    >
        {#each parts as part, i (part.label)}
            <li
                data-tlxk="pricing-breakdown-part"
                style:--i={i}
                style:flex-grow={part.amount}
                class="flex basis-0 gap-5 before:w-20 before:shrink-0 before:bg-[color-mix(in_oklab,var(--primary)_calc(100%-var(--i)/var(--parts)*75%),var(--background))] first:before:rounded-t-[calc(var(--radius)*2)] last:before:rounded-b-[calc(var(--radius)*2)] sm:gap-8 sm:before:w-40"
            >
                <div
                    class="flex grow items-start justify-between gap-4 border-t py-2"
                >
                    <div>
                        <p class="font-medium">{part.label}</p>
                        {#if part.note}
                            <p class="text-pretty text-muted-foreground">
                                {part.note}
                            </p>
                        {/if}
                    </div>
                    <p class="font-heading text-xl font-semibold tabular-nums">
                        {money.format(part.amount)}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
