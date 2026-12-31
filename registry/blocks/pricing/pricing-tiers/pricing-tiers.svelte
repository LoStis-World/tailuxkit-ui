<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingLink = { label: string; href: string };

    export type PricingTier = {
        name: string;
        description: string;
        monthly: string;
        yearly: string;
        features: string[];
        cta: ActionLink;
        featured?: boolean;
        badge?: string;
    };

    export type PricingTiersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        tiers?: PricingTier[];
        period?: 'monthly' | 'yearly';
        monthlyLabel?: string;
        yearlyLabel?: string;
        monthlyNote?: string;
        yearlyNote?: string;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    const defaultTiers: PricingTier[] = [
        {
            name: 'Taster',
            description: 'For one person trying new roasts.',
            monthly: '€9',
            yearly: '€7',
            features: [
                'One 250 g bag a month',
                'Free delivery',
                'Skip or pause any month',
            ],
            cta: { label: 'Subscribe', href: '#' },
        },
        {
            name: 'Regular',
            description: 'For households that brew every day.',
            monthly: '€29',
            yearly: '€24',
            features: [
                'Three bags a month',
                'Pick your roasts or let us choose',
                'Ground to order',
                'Free delivery',
            ],
            cta: { label: 'Subscribe', href: '#' },
            featured: true,
            badge: 'Most popular',
        },
        {
            name: 'Office',
            description: 'For offices with a coffee machine.',
            monthly: '€79',
            yearly: '€65',
            features: [
                'Everything in Regular',
                'Up to 5 kg a month',
                'Delivery on a fixed weekday',
                'Priority support',
            ],
            cta: { label: 'Contact sales', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Pricing',
        title = 'Fresh coffee on your schedule',
        description = 'Every plan includes free delivery. Switch, pause or cancel at any time.',
        tiers = defaultTiers,
        period = $bindable('monthly'),
        monthlyLabel = 'Monthly',
        yearlyLabel = 'Yearly',
        monthlyNote = 'per month',
        yearlyNote = 'per month, billed yearly',
        effect = 'none',
        class: className,
        ...restProps
    }: PricingTiersProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-tiers"
    {...restProps}
    class={cn(
        'group/pricing mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mx-auto flex max-w-2xl flex-col items-center text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <SegmentedControl
            label="Billing period"
            bind:value={period}
            options={[
                { value: 'monthly', label: monthlyLabel },
                { value: 'yearly', label: yearlyLabel },
            ]}
            class="mt-8"
        />
    </div>

    <ul
        role="list"
        class="mt-12 grid rounded-[2rem] bg-muted p-2 sm:mt-16 lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[auto_auto_auto_1fr]"
    >
        {#each tiers as tier, i (tier.name)}
            <li
                data-featured={tier.featured ? '' : undefined}
                style:--i={i}
                class="grid content-start rounded-3xl p-6 data-featured:bg-card data-featured:text-card-foreground data-featured:shadow-lg dark:data-featured:bg-foreground/10 sm:p-8 lg:row-span-4 lg:grid-rows-subgrid"
            >
                <div>
                    <div class="flex items-center justify-between gap-3">
                        <Heading as="h3" class="mb-0 text-xl/snug">
                            {tier.name}
                        </Heading>
                        {#if tier.badge}
                            <span class="text-sm font-medium text-primary">
                                {tier.badge}
                            </span>
                        {/if}
                    </div>
                    <p class="mt-1 text-pretty text-muted-foreground">
                        {tier.description}
                    </p>
                </div>

                <div class="mt-8">
                    <p
                        class="grid w-fit overflow-clip font-heading text-6xl/[1.3] font-semibold tracking-tight tabular-nums mask-y-from-80% *:[grid-area:1/1]"
                    >
                        <span
                            class="motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:delay-[calc(var(--i)*60ms)] group-has-[[value=yearly]:checked]/pricing:invisible group-has-[[value=yearly]:checked]/pricing:opacity-0 motion-safe:group-has-[[value=yearly]:checked]/pricing:-translate-y-full"
                        >
                            {tier.monthly}
                        </span>
                        <span
                            class="invisible opacity-0 motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:delay-[calc(var(--i)*60ms)] group-has-[[value=yearly]:checked]/pricing:visible group-has-[[value=yearly]:checked]/pricing:opacity-100 motion-safe:translate-y-full motion-safe:group-has-[[value=yearly]:checked]/pricing:translate-y-0"
                        >
                            {tier.yearly}
                        </span>
                    </p>
                    <p class="grid text-muted-foreground *:[grid-area:1/1]">
                        <span
                            class="motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:delay-[calc(var(--i)*60ms)] group-has-[[value=yearly]:checked]/pricing:invisible group-has-[[value=yearly]:checked]/pricing:opacity-0"
                        >
                            {monthlyNote}
                        </span>
                        <span
                            class="invisible opacity-0 motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:delay-[calc(var(--i)*60ms)] group-has-[[value=yearly]:checked]/pricing:visible group-has-[[value=yearly]:checked]/pricing:opacity-100"
                        >
                            {yearlyNote}
                        </span>
                    </p>
                </div>

                <ActionButton
                    size="lg"
                    href={tier.cta.href}
                    variant={tier.cta.variant ??
                        (tier.featured ? 'default' : 'outline')}
                    effect={tier.cta.effect ?? effect}
                    class="mt-8 w-full"
                >
                    {tier.cta.label}
                </ActionButton>

                <ul role="list" class="mt-8 flex flex-col">
                    {#each tier.features as feature (feature)}
                        <li
                            class="flex gap-3 border-t border-foreground/10 py-3"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class={cn(
                                    'mt-1 size-4 shrink-0',
                                    tier.featured
                                        ? 'text-primary'
                                        : 'text-muted-foreground',
                                )}
                            >
                                <path d="M20 6 9 17l-5-5" />
                            </svg>
                            {feature}
                        </li>
                    {/each}
                </ul>
            </li>
        {/each}
    </ul>
</section>
