<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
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
        monthlyNote = '/ month',
        yearlyNote = '/ month, billed yearly',
        class: className,
        ...restProps
    }: PricingSectionsProps = $props();
</script>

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

    <ul class="mt-12 grid items-start gap-6 lg:grid-cols-3">
        {#each tiers as tier (tier.name)}
            <li
                class={cn(
                    'flex h-full flex-col rounded-3xl border p-2',
                    tier.featured
                        ? 'border-foreground bg-foreground text-background'
                        : 'bg-card text-card-foreground',
                )}
            >
                <div
                    class={cn(
                        'rounded-2xl p-6',
                        tier.featured ? 'bg-background/10' : 'bg-muted/70',
                    )}
                >
                    <div class="flex items-center justify-between gap-3">
                        <Heading as="h3" class="mb-0 text-lg/snug text-current">
                            {tier.name}
                        </Heading>
                        {#if tier.badge}
                            <span
                                class="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground"
                            >
                                {tier.badge}
                            </span>
                        {/if}
                    </div>
                    <p
                        class={cn(
                            'mt-1 text-sm text-pretty',
                            tier.featured
                                ? 'text-background/70'
                                : 'text-muted-foreground',
                        )}
                    >
                        {tier.tagline}
                    </p>
                    <p class="mt-6 flex flex-wrap items-baseline gap-x-2">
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
                                class={cn(
                                    'text-sm group-has-[[value=yearly]:checked]/pricing:hidden',
                                    tier.featured
                                        ? 'text-background/70'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {monthlyNote}
                            </span>
                            <span
                                class={cn(
                                    'hidden text-sm group-has-[[value=yearly]:checked]/pricing:inline',
                                    tier.featured
                                        ? 'text-background/70'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {yearlyNote}
                            </span>
                        {/if}
                    </p>
                </div>

                <div class="flex flex-1 flex-col gap-6 px-6 pt-6">
                    {#each tier.groups as group (group.title)}
                        <div>
                            <Heading
                                as="h4"
                                class={cn(
                                    'mb-0 font-sans text-xs font-medium tracking-wider uppercase',
                                    tier.featured
                                        ? 'text-background/60'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {group.title}
                            </Heading>
                            <ul class="mt-3 flex flex-col gap-2.5 text-sm">
                                {#each group.items as item (item)}
                                    <li class="flex gap-3">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            aria-hidden="true"
                                            class={cn(
                                                'mt-0.5 size-4 shrink-0',
                                                tier.featured
                                                    ? 'text-background/70'
                                                    : 'text-muted-foreground',
                                            )}
                                        >
                                            <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                        {item}
                                    </li>
                                {/each}
                            </ul>
                        </div>
                    {/each}
                </div>

                <div class="p-4 pt-8">
                    <ActionButton
                        href={tier.cta.href}
                        variant={tier.cta.variant}
                        effect={tier.cta.effect ?? 'none'}
                        class={cn(
                            'h-11 w-full justify-between rounded-xl px-4',
                            tier.cta.variant === 'link' && 'text-current',
                            !tier.cta.variant &&
                                (tier.featured
                                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                    : 'border-border bg-background text-foreground hover:bg-muted'),
                        )}
                    >
                        {tier.cta
                            .label}{#if !tier.cta.effect || tier.cta.effect === 'none'}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-4"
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
