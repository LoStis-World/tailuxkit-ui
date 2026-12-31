<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingLink = { label: string; href: string };

    export type PricingDividerTier = {
        name: string;
        description: string;
        monthly: string;
        yearly?: string;
        features: string[];
        cta: ActionLink;
        featured?: boolean;
        badge?: string;
    };

    export type PricingDividerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        tiers?: PricingDividerTier[];
        period?: 'monthly' | 'yearly';
        monthlyLabel?: string;
        yearlyLabel?: string;
        monthlyNote?: string;
        yearlyNote?: string;
        featuresLabel?: string;
        note?: string;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    const defaultTiers: PricingDividerTier[] = [
        {
            name: 'Free',
            description: 'For trying it out with a single portfolio.',
            monthly: '€0',
            yearly: '€0',
            features: [
                'Track up to five holdings',
                'Prices updated every 15 minutes',
                'Mobile app',
                'One watchlist',
            ],
            cta: { label: 'Start for free', href: '#' },
        },
        {
            name: 'Pro',
            description: 'For investors who check in every day.',
            monthly: '€12',
            yearly: '€10',
            features: [
                'Unlimited holdings',
                'Live prices',
                'Alerts when prices move',
                'Dividend calendar',
                'Export to CSV',
            ],
            cta: { label: 'Try Pro for 14 days', href: '#' },
            featured: true,
            badge: 'Popular',
        },
        {
            name: 'Advisor',
            description: 'For advisors who manage money for clients.',
            monthly: 'Custom',
            features: [
                'A dedicated account manager',
                'Client reports with your logo',
                'Access for your whole team',
                'Data import from your bank',
            ],
            cta: { label: 'Contact us', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Pricing',
        title = 'Plans for every kind of investor',
        description = 'Start free and upgrade when your portfolio grows.',
        tiers = defaultTiers,
        period = $bindable('monthly'),
        monthlyLabel = 'Monthly',
        yearlyLabel = 'Yearly',
        monthlyNote = 'per month',
        yearlyNote = 'per month, billed yearly',
        featuresLabel = 'Included',
        note = 'No card needed to start. Cancel any time.',
        effect = 'none',
        class: className,
        ...restProps
    }: PricingDividerProps = $props();
</script>

{#snippet swap(monthly: string, yearly: string | undefined, roll: boolean)}
    <span
        class={cn(
            'grid w-fit *:[grid-area:1/1]',
            roll && 'overflow-clip mask-y-from-80%',
        )}
    >
        <span
            class={cn(
                yearly &&
                    'motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:delay-[calc(var(--i,0)*60ms)] group-has-[[value=yearly]:checked]/pricing:invisible group-has-[[value=yearly]:checked]/pricing:opacity-0',
                yearly &&
                    roll &&
                    'motion-safe:group-has-[[value=yearly]:checked]/pricing:-translate-y-full',
            )}
        >
            {monthly}
        </span>
        {#if yearly}
            <span
                class={cn(
                    'invisible opacity-0 motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:delay-[calc(var(--i,0)*60ms)] group-has-[[value=yearly]:checked]/pricing:visible group-has-[[value=yearly]:checked]/pricing:opacity-100',
                    roll &&
                        'motion-safe:translate-y-full motion-safe:group-has-[[value=yearly]:checked]/pricing:translate-y-0',
                )}
            >
                {yearly}
            </span>
        {/if}
    </span>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="pricing-divider"
    {...restProps}
    class={cn(
        'group/pricing mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mx-auto flex max-w-2xl flex-col items-center text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">
                {eyebrow}
            </p>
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
        class="mt-12 grid divide-y border-y sm:mt-16 lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[auto_auto_auto_1fr] lg:divide-x lg:divide-y-0"
    >
        {#each tiers as tier, i (tier.name)}
            <li
                data-featured={tier.featured || undefined}
                style:--i={i}
                class="relative grid content-start px-4 py-10 data-featured:bg-linear-to-b data-featured:from-primary/12 data-featured:to-60% data-featured:before:absolute data-featured:before:inset-x-0 data-featured:before:-top-px data-featured:before:h-0.5 data-featured:before:bg-primary sm:px-8 lg:row-span-4 lg:grid-rows-subgrid lg:py-12"
            >
                <div>
                    <div class="flex items-baseline justify-between gap-3">
                        <Heading as="h3" class="mb-0 text-xl/snug text-current">
                            {tier.name}
                        </Heading>
                        {#if tier.badge}
                            <span
                                class="text-sm font-medium text-[var(--primary-text,var(--primary))]"
                            >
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
                        class="font-heading text-6xl/[1.3] font-semibold tracking-tight tabular-nums"
                    >
                        {@render swap(tier.monthly, tier.yearly, true)}
                    </p>
                    {#if tier.yearly}
                        <p class="text-muted-foreground">
                            {@render swap(monthlyNote, yearlyNote, false)}
                        </p>
                    {/if}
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

                <div class="mt-10">
                    <p
                        class="flex items-center gap-4 text-sm font-medium text-muted-foreground after:h-px after:flex-1 after:bg-foreground/15"
                    >
                        {featuresLabel}
                    </p>
                    <ul role="list" class="mt-5 grid gap-3">
                        {#each tier.features as feature (feature)}
                            <li>{feature}</li>
                        {/each}
                    </ul>
                </div>
            </li>
        {/each}
    </ul>

    {#if note}
        <p class="mt-10 text-center text-sm text-muted-foreground">{note}</p>
    {/if}
</section>
