<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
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
        monthlyNote = '/ month',
        yearlyNote = '/ month, billed yearly',
        featuresLabel = 'Included',
        note = 'No card needed to start. Cancel any time.',
        class: className,
        ...restProps
    }: PricingDividerProps = $props();
</script>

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
            <p
                class="mb-5 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <SegmentedControl
            label="Billing period"
            size="sm"
            bind:value={period}
            options={[
                { value: 'monthly', label: monthlyLabel },
                { value: 'yearly', label: yearlyLabel },
            ]}
            class="mt-8"
        />
    </div>

    <ul class="mt-12 grid gap-6 lg:grid-cols-3">
        {#each tiers as tier, i (tier.name)}
            <li
                class={cn(
                    'relative isolate flex flex-col overflow-clip rounded-3xl border bg-card p-6 text-card-foreground sm:p-8',
                    tier.featured &&
                        'border-primary/40 before:absolute before:inset-x-0 before:top-0 before:-z-1 before:h-48 before:bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent)]',
                )}
            >
                <div class="flex items-start justify-between gap-3">
                    <span
                        aria-hidden="true"
                        class={cn(
                            'grid size-10 place-items-center rounded-xl border',
                            tier.featured
                                ? 'border-primary/50 bg-primary text-primary-foreground shadow-[0_0_24px_color-mix(in_oklab,var(--primary)_45%,transparent)]'
                                : 'bg-muted text-muted-foreground',
                        )}
                    >
                        <svg viewBox="0 0 16 16" class="size-4 fill-current">
                            {#if i % 3 === 0}
                                <circle cx="8" cy="8" r="4" />
                            {:else if i % 3 === 1}
                                <path d="M8 2 14 8 8 14 2 8Z" />
                            {:else}
                                <path
                                    d="M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z"
                                />
                            {/if}
                        </svg>
                    </span>
                    {#if tier.badge}
                        <span
                            class="rounded-full border px-2.5 py-0.5 text-xs font-medium"
                        >
                            {tier.badge}
                        </span>
                    {/if}
                </div>

                <Heading as="h3" class="mt-6 mb-0 text-lg/snug text-current">
                    {tier.name}
                </Heading>
                <p class="mt-3 flex flex-wrap items-baseline gap-x-1.5">
                    <span
                        class={cn(
                            'font-heading text-4xl font-semibold tracking-tight tabular-nums',
                            tier.yearly &&
                                'group-has-[[value=yearly]:checked]/pricing:hidden',
                        )}
                    >
                        {tier.monthly}
                    </span>
                    {#if tier.yearly}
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
                    {/if}
                </p>
                <p class="mt-3 text-sm text-pretty text-muted-foreground">
                    {tier.description}
                </p>

                <ActionButton
                    href={tier.cta.href}
                    size="lg"
                    variant={tier.cta.variant ??
                        (tier.featured ? 'default' : 'secondary')}
                    effect={tier.cta.effect ?? 'none'}
                    class="mt-6 w-full"
                >
                    {tier.cta.label}
                </ActionButton>

                <p
                    class="mt-8 flex items-center gap-3 text-xs font-medium tracking-wider text-muted-foreground uppercase before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border"
                >
                    {featuresLabel}
                </p>

                <ul class="mt-5 flex flex-col gap-3 text-sm">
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

    {#if note}
        <p class="mt-10 text-center text-sm text-muted-foreground">{note}</p>
    {/if}
</section>
