<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingInlinePlan = {
        name: string;
        amount: string;
        description: string;
        monthly: string;
        yearly: string;
        href: string;
        variant?: ActionLink['variant'];
        effect?: ActionLink['effect'];
        featured?: boolean;
    };

    export type PricingInlineProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        plans?: PricingInlinePlan[];
        period?: 'monthly' | 'yearly';
        monthlyLabel?: string;
        yearlyLabel?: string;
        periodNote?: string;
        ctaLabel?: string;
        featuredLabel?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        title = 'Fresh beans, paid',
        description = 'Roasted on Monday, at your door by Thursday. Skip a month or cancel whenever you like.',
        plans = [
            {
                name: 'Taster',
                amount: '250 g a month',
                description: 'A new single origin each time.',
                monthly: '€14',
                yearly: '€12',
                href: '#',
            },
            {
                name: 'Daily',
                amount: '1 kg a month',
                description: 'Two coffees a day for two people.',
                monthly: '€39',
                yearly: '€33',
                href: '#',
                featured: true,
            },
            {
                name: 'Office',
                amount: '3 kg a month',
                description: 'For a team of ten, with a grinder on loan.',
                monthly: '€99',
                yearly: '€84',
                href: '#',
            },
        ],
        period = $bindable('monthly'),
        monthlyLabel = 'Monthly',
        yearlyLabel = 'Yearly',
        periodNote = 'per month',
        ctaLabel = 'Choose',
        featuredLabel = 'Most picked',
        note = 'Shipping inside the EU is included. Yearly plans are billed once a year.',
        class: className,
        ...restProps
    }: PricingInlineProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-inline"
    {...restProps}
    class={cn(
        'group/pricing mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="flex flex-wrap items-center gap-x-5 gap-y-4 border-b pb-8">
        <Heading as="h2" class="mb-0">{title}</Heading>
        <SegmentedControl
            label="Billing period"
            bind:value={period}
            options={[
                { value: 'monthly', label: monthlyLabel },
                { value: 'yearly', label: yearlyLabel },
            ]}
        />
    </div>
    {#if description}
        <p class="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <ul role="list" class="mt-10 grid gap-3">
        {#each plans as plan (plan.name)}
            <li
                data-tlxk="pricing-inline-plan"
                data-featured={plan.featured || undefined}
                class="grid items-center gap-x-6 gap-y-4 rounded-[calc(var(--radius)*2)] border bg-card p-5 text-card-foreground sm:grid-cols-[1fr_auto_auto] sm:p-6 data-featured:border-primary data-featured:shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_18%,transparent)]"
            >
                <div>
                    <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <Heading as="h3" class="mb-0 text-xl font-semibold">
                            {plan.name}
                        </Heading>
                        <span class="text-sm text-muted-foreground">
                            {plan.amount}
                        </span>
                        {#if plan.featured && featuredLabel}
                            <span
                                class="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground"
                            >
                                {featuredLabel}
                            </span>
                        {/if}
                    </div>
                    <p class="mt-1 text-sm text-pretty text-muted-foreground">
                        {plan.description}
                    </p>
                </div>
                <p class="flex items-baseline gap-1.5 sm:justify-end">
                    <span
                        class="font-heading text-3xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:hidden"
                    >
                        {plan.monthly}
                    </span>
                    <span
                        class="font-heading hidden text-3xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:inline"
                    >
                        {plan.yearly}
                    </span>
                    <span class="text-sm text-muted-foreground">
                        {periodNote}
                    </span>
                </p>
                <ActionButton
                    href={plan.href}
                    variant={plan.variant ||
                        (plan.featured ? 'default' : 'outline')}
                    effect={plan.effect || 'none'}
                    class="sm:min-w-28"
                >
                    {ctaLabel}
                    <span class="sr-only">{plan.name}</span>
                </ActionButton>
            </li>
        {/each}
    </ul>
    {#if note}
        <p class="mt-6 text-sm text-muted-foreground">{note}</p>
    {/if}
</section>
