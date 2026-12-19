<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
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
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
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

    <ul class="mt-12 grid gap-6 lg:grid-cols-3">
        {#each tiers as tier (tier.name)}
            <li
                class={cn(
                    'flex flex-col rounded-3xl border bg-card p-8 text-card-foreground',
                    tier.featured && 'border-primary ring-1 ring-primary',
                )}
            >
                <div class="flex items-center justify-between gap-3">
                    <Heading as="h3" class="mb-0 text-lg/snug">
                        {tier.name}
                    </Heading>
                    {#if tier.badge}
                        <span
                            class="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                        >
                            {tier.badge}
                        </span>
                    {/if}
                </div>
                <p class="mt-2 text-sm text-pretty text-muted-foreground">
                    {tier.description}
                </p>

                <p class="mt-6 flex items-baseline gap-2">
                    <span
                        class="font-heading text-4xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:hidden"
                    >
                        {tier.monthly}
                    </span>
                    <span
                        class="font-heading hidden text-4xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:inline"
                    >
                        {tier.yearly}
                    </span>
                    <span
                        class="text-sm text-muted-foreground group-has-[[value=yearly]:checked]/pricing:hidden"
                    >
                        {monthlyNote}
                    </span>
                    <span
                        class="hidden text-sm text-muted-foreground group-has-[[value=yearly]:checked]/pricing:inline"
                    >
                        {yearlyNote}
                    </span>
                </p>

                <ActionButton
                    href={tier.cta.href}
                    size="lg"
                    variant={tier.cta.variant ??
                        (tier.featured ? 'default' : 'outline')}
                    effect={tier.cta.effect ?? 'none'}
                    class="mt-6 w-full"
                >
                    {tier.cta.label}
                </ActionButton>

                <ul class="mt-8 flex flex-col gap-3 border-t pt-6 text-sm">
                    {#each tier.features as feature (feature)}
                        <li class="flex gap-3">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="mt-0.5 size-4 shrink-0 text-primary"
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
