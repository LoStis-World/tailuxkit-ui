<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingLink = { label: string; href: string };

    export type PricingRaisedTier = {
        name: string;
        audience: string;
        monthly: string;
        yearly?: string;
        features: string[];
        cta: ActionLink;
        featured?: boolean;
        badge?: string;
    };

    export type PricingRaisedProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        highlight?: string;
        description?: string;
        tiers?: PricingRaisedTier[];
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

    const defaultTiers: PricingRaisedTier[] = [
        {
            name: 'Practice',
            audience: 'One room, up to three therapists',
            monthly: '€49',
            yearly: '€39',
            features: [
                'Online booking',
                'Patient records',
                'Receipts after each session',
                'Email support',
            ],
            cta: { label: 'Choose Practice', href: '#' },
        },
        {
            name: 'Clinic',
            audience: 'Several rooms and a front desk',
            monthly: '€149',
            yearly: '€119',
            features: [
                'Everything in Practice',
                'Up to 25 staff accounts',
                'Shared calendar for rooms',
                'Text reminders',
                'Reports for each therapist',
                'Phone support',
            ],
            cta: { label: 'Get started', href: '#' },
            featured: true,
            badge: 'Most popular',
        },
        {
            name: 'Group',
            audience: 'Several locations under one roof',
            monthly: "Let's talk",
            features: [
                'Unlimited staff accounts',
                'One login for every location',
                'Your own branding',
                'Help moving your data',
            ],
            cta: { label: 'Book a call', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        title = 'Simple pricing for',
        highlight = 'every practice',
        description = 'No setup fee and no contract. Pay monthly or save with a yearly plan.',
        tiers = defaultTiers,
        period = $bindable('monthly'),
        monthlyLabel = 'Monthly',
        yearlyLabel = 'Yearly',
        monthlyNote = '/ month',
        yearlyNote = '/ month, yearly',
        class: className,
        ...restProps
    }: PricingRaisedProps = $props();
</script>

{#snippet check(featured: boolean | undefined)}
    <span
        aria-hidden="true"
        class={cn(
            'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
            featured
                ? 'bg-primary-foreground text-primary'
                : 'bg-muted text-foreground',
        )}
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-2.5"
        >
            <path d="M20 6 9 17l-5-5" />
        </svg>
    </span>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="pricing-raised"
    {...restProps}
    class={cn(
        'group/pricing mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Heading as="h2" class="mb-0">
            {title}
            {#if highlight}<span class="text-primary">{highlight}</span>{/if}
        </Heading>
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

    <ul class="mt-16 grid items-center gap-6 lg:grid-cols-3 lg:gap-4">
        {#each tiers as tier (tier.name)}
            <li
                class={cn(
                    'flex flex-col rounded-3xl p-8',
                    tier.featured
                        ? 'bg-primary text-primary-foreground shadow-xl lg:py-12'
                        : 'border bg-card text-card-foreground shadow-sm',
                )}
            >
                <div class="flex items-start justify-between gap-3">
                    <Heading as="h3" class="mb-0 text-xl/snug text-current">
                        {tier.name}
                    </Heading>
                    {#if tier.badge}
                        <span
                            class="rounded-full bg-primary-foreground/15 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
                        >
                            {tier.badge}
                        </span>
                    {/if}
                </div>
                <p
                    class={cn(
                        'mt-1 text-sm',
                        tier.featured
                            ? 'text-primary-foreground/75'
                            : 'text-muted-foreground',
                    )}
                >
                    {tier.audience}
                </p>

                <p class="mt-6 flex flex-wrap items-baseline gap-x-1">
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
                            class="hidden font-heading text-4xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:inline"
                        >
                            {tier.yearly}
                        </span>
                        <span
                            class={cn(
                                'text-sm group-has-[[value=yearly]:checked]/pricing:hidden',
                                tier.featured
                                    ? 'text-primary-foreground/75'
                                    : 'text-muted-foreground',
                            )}
                        >
                            {monthlyNote}
                        </span>
                        <span
                            class={cn(
                                'hidden text-sm group-has-[[value=yearly]:checked]/pricing:inline',
                                tier.featured
                                    ? 'text-primary-foreground/75'
                                    : 'text-muted-foreground',
                            )}
                        >
                            {yearlyNote}
                        </span>
                    {/if}
                </p>

                <ul class="mt-6 flex flex-1 flex-col gap-3 text-sm">
                    {#each tier.features as feature (feature)}
                        <li class="flex gap-3">
                            {@render check(tier.featured)}
                            {feature}
                        </li>
                    {/each}
                </ul>

                <ActionButton
                    href={tier.cta.href}
                    variant={tier.cta.variant}
                    effect={tier.cta.effect ?? 'none'}
                    class={cn(
                        'mt-8 h-11 w-full rounded-full px-6',
                        tier.cta.variant === 'link' && 'text-current',
                        !tier.cta.variant &&
                            (tier.featured
                                ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
                                : 'border-border bg-background text-foreground hover:bg-muted'),
                    )}
                >
                    {tier.cta.label}
                </ActionButton>
            </li>
        {/each}
    </ul>
</section>
