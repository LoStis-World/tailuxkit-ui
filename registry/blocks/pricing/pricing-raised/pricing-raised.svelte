<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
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
        effect?: ActionButtonEffect;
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
        monthlyNote = 'per month',
        yearlyNote = 'per month, billed yearly',
        effect = 'none',
        class: className,
        ...restProps
    }: PricingRaisedProps = $props();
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
        class="mt-12 grid gap-3 sm:mt-16 lg:auto-cols-fr lg:grid-flow-col lg:gap-1"
    >
        {#each tiers as tier, i (tier.name)}
            <li
                style:--i={i}
                class={cn(
                    'flex flex-col rounded-3xl p-6 sm:p-8',
                    tier.featured
                        ? 'bg-primary text-primary-foreground shadow-2xl lg:z-1 lg:px-10 lg:-mx-5 lg:py-14'
                        : 'bg-muted lg:my-8 lg:px-10',
                )}
            >
                <div class="flex items-baseline justify-between gap-3">
                    <Heading as="h3" class="mb-0 text-xl/snug text-current">
                        {tier.name}
                    </Heading>
                    {#if tier.badge}
                        <span class="text-sm font-medium whitespace-nowrap">
                            {tier.badge}
                        </span>
                    {/if}
                </div>
                <p
                    class={cn(
                        'mt-1 text-pretty',
                        tier.featured
                            ? 'text-primary-foreground/80'
                            : 'text-muted-foreground',
                    )}
                >
                    {tier.audience}
                </p>

                <p
                    class={cn(
                        'mt-6 font-heading leading-[1.3] font-semibold tracking-tight tabular-nums',
                        tier.featured ? 'text-7xl' : 'text-5xl',
                    )}
                >
                    {@render swap(tier.monthly, tier.yearly, true)}
                </p>
                {#if tier.yearly}
                    <p
                        class={cn(
                            tier.featured
                                ? 'text-primary-foreground/80'
                                : 'text-muted-foreground',
                        )}
                    >
                        {@render swap(monthlyNote, yearlyNote, false)}
                    </p>
                {/if}

                <ul
                    role="list"
                    class="mt-6 mb-6 divide-y divide-current/15 border-t border-current/15"
                >
                    {#each tier.features as feature (feature)}
                        <li class="py-3">{feature}</li>
                    {/each}
                </ul>

                <ActionButton
                    size="lg"
                    href={tier.cta.href}
                    variant={tier.cta.variant}
                    effect={tier.cta.effect ?? effect}
                    class={cn(
                        'mt-auto w-full rounded-full',
                        tier.cta.variant === 'link' && 'text-current',
                        !tier.cta.variant &&
                            (tier.featured
                                ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
                                : 'border-border bg-background text-foreground hover:bg-background/70'),
                    )}
                >
                    {tier.cta.label}
                </ActionButton>
            </li>
        {/each}
    </ul>
</section>
