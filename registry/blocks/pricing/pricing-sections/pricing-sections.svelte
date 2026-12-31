<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingLink = { label: string; href: string };

    export type PricingGroup = { title: string; items: string[] };

    export type PricingSectionsTier = {
        name: string;
        tagline: string;
        monthly: string;
        yearly?: string;
        groups: PricingGroup[];
        cta: ActionLink;
        featured?: boolean;
        badge?: string;
    };

    export type PricingSectionsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        tiers?: PricingSectionsTier[];
        period?: 'monthly' | 'yearly';
        monthlyLabel?: string;
        yearlyLabel?: string;
        yearlyHint?: string;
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

    const defaultTiers: PricingSectionsTier[] = [
        {
            name: 'Starter',
            tagline: 'For a first shop with a few products.',
            monthly: '€19',
            yearly: '€15',
            groups: [
                { title: 'Card fees from', items: ['2.5% per payment'] },
                {
                    title: 'Included',
                    items: [
                        'One sales channel',
                        'Email support',
                        'Basic reports',
                    ],
                },
            ],
            cta: { label: 'Start a free trial', href: '#' },
        },
        {
            name: 'Growth',
            tagline: 'For shops that sell every day.',
            monthly: '€49',
            yearly: '€39',
            groups: [
                { title: 'Card fees from', items: ['1.8% per payment'] },
                {
                    title: 'Included',
                    items: [
                        'Three sales channels',
                        'Chat and email support',
                        'Stock across two locations',
                        'Sales reports by product',
                    ],
                },
            ],
            cta: { label: 'Start a free trial', href: '#' },
            featured: true,
            badge: 'Most popular',
        },
        {
            name: 'Scale',
            tagline: 'For brands with a team behind the counter.',
            monthly: '€199',
            yearly: '€159',
            groups: [
                { title: 'Card fees from', items: ['1.2% per payment'] },
                {
                    title: 'Included',
                    items: [
                        'Unlimited sales channels',
                        'Priority support',
                        'Stock across ten locations',
                        'Custom reports',
                        'Twenty staff accounts',
                    ],
                },
            ],
            cta: { label: 'Talk to sales', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Plans',
        title = 'Start small, grow without switching',
        description = 'Every plan comes with a 14-day trial. Change or cancel whenever you like.',
        tiers = defaultTiers,
        period = $bindable('monthly'),
        monthlyLabel = 'Monthly',
        yearlyLabel = 'Yearly',
        yearlyHint = 'Save 20%',
        monthlyNote = 'per month',
        yearlyNote = 'per month, billed yearly',
        effect = 'none',
        class: className,
        ...restProps
    }: PricingSectionsProps = $props();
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
    data-tlxk="pricing-sections"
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
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <SegmentedControl
                label="Billing period"
                bind:value={period}
                options={[
                    { value: 'monthly', label: monthlyLabel },
                    { value: 'yearly', label: yearlyLabel },
                ]}
            />
            {#if yearlyHint}
                <span class="text-sm font-medium text-primary">
                    {yearlyHint}
                </span>
            {/if}
        </div>
    </div>

    <ul
        role="list"
        style:--rows={Math.max(...tiers.map((tier) => tier.groups.length)) + 2}
        class="mt-12 grid gap-4 sm:mt-16 lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[repeat(calc(var(--rows)-1),auto)_1fr] lg:gap-y-0"
    >
        {#each tiers as tier, i (tier.name)}
            <li
                style:--i={i}
                class={cn(
                    'grid content-start rounded-3xl border p-2 lg:row-[span_var(--rows)] lg:grid-rows-subgrid',
                    tier.featured
                        ? 'border-foreground bg-foreground text-background'
                        : 'bg-card text-card-foreground',
                )}
            >
                <div
                    class={cn(
                        'flex flex-col rounded-2xl p-6',
                        tier.featured ? 'bg-background/10' : 'bg-muted',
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
                                ? 'text-background/70'
                                : 'text-muted-foreground',
                        )}
                    >
                        {tier.tagline}
                    </p>
                    <p
                        class="mt-auto pt-6 font-heading text-6xl/[1.3] font-semibold tracking-tight tabular-nums"
                    >
                        {@render swap(tier.monthly, tier.yearly, true)}
                    </p>
                    {#if tier.yearly}
                        <p
                            class={cn(
                                tier.featured
                                    ? 'text-background/70'
                                    : 'text-muted-foreground',
                            )}
                        >
                            {@render swap(monthlyNote, yearlyNote, false)}
                        </p>
                    {/if}
                </div>

                {#each tier.groups as group (group.title)}
                    <div class="px-6 pt-8">
                        <Heading
                            as="h4"
                            class="mb-0 border-b border-current/20 pb-3 font-sans text-base font-semibold tracking-normal text-current"
                        >
                            {group.title}
                        </Heading>
                        <ul role="list" class="mt-3 grid gap-2">
                            {#each group.items as item (item)}
                                <li
                                    class={cn(
                                        tier.featured
                                            ? 'text-background/80'
                                            : 'text-muted-foreground',
                                    )}
                                >
                                    {item}
                                </li>
                            {/each}
                        </ul>
                    </div>
                {/each}

                <div class="self-end p-4 pt-8 lg:row-start-[-2]">
                    <ActionButton
                        size="lg"
                        href={tier.cta.href}
                        variant={tier.cta.variant}
                        effect={tier.cta.effect ?? effect}
                        class={cn(
                            'w-full justify-start rounded-xl *:last:ms-auto',
                            tier.cta.variant === 'link' && 'text-current',
                            !tier.cta.variant &&
                                (tier.featured
                                    ? 'bg-primary text-primary-foreground [--action-fill-text:var(--foreground)] [--action-fill:var(--background)] hover:bg-primary/90'
                                    : 'border-border bg-background text-foreground hover:bg-muted'),
                        )}
                    >
                        {tier.cta
                            .label}{#if (tier.cta.effect ?? effect) === 'none'}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-4 rtl:-scale-x-100"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        {/if}
                    </ActionButton>
                </div>
            </li>
        {/each}
    </ul>
</section>
