<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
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
        effect?: ActionButtonEffect;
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
        effect = 'none',
        class: className,
        ...restProps
    }: PricingInlineProps = $props();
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
    data-tlxk="pricing-inline"
    {...restProps}
    class={cn(
        'group/pricing mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="flex flex-wrap items-center gap-x-5 gap-y-4">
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
        <p class="mt-4 max-w-2xl text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <ul role="list" class="mt-10 grid">
        {#each plans as plan, i (plan.name)}
            <li
                data-tlxk="pricing-inline-plan"
                data-featured={plan.featured || undefined}
                style:--i={i}
                class="group/plan grid items-center gap-x-10 gap-y-5 border-b py-8 data-featured:rounded-3xl data-featured:border-transparent data-featured:bg-primary data-featured:px-6 data-featured:text-primary-foreground has-[+[data-featured]]:border-transparent sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:data-featured:-mx-4 sm:data-featured:px-4 xl:data-featured:-mx-8 xl:data-featured:px-8"
            >
                <div>
                    <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <Heading
                            as="h3"
                            class="mb-0 text-3xl font-semibold text-current"
                        >
                            {plan.name}
                        </Heading>
                        <span class="font-medium">{plan.amount}</span>
                        {#if plan.featured && featuredLabel}
                            <span class="text-sm font-medium">
                                {featuredLabel}
                            </span>
                        {/if}
                    </div>
                    <p
                        class="mt-1 text-pretty text-muted-foreground group-data-featured/plan:text-primary-foreground/80"
                    >
                        {plan.description}
                    </p>
                </div>
                <p class="flex items-baseline gap-2 sm:justify-end">
                    <span
                        class="font-heading text-5xl/[1.3] font-semibold tracking-tight tabular-nums"
                    >
                        {@render swap(plan.monthly, plan.yearly, true)}
                    </span>
                    <span
                        class="text-muted-foreground group-data-featured/plan:text-primary-foreground/80"
                    >
                        {periodNote}
                    </span>
                </p>
                <ActionButton
                    size="lg"
                    href={plan.href}
                    variant={plan.variant || 'outline'}
                    effect={plan.effect || effect}
                    class={cn(
                        'sm:min-w-32',
                        plan.featured &&
                            !plan.variant &&
                            'border-transparent bg-primary-foreground text-primary hover:bg-primary-foreground/90 dark:bg-primary-foreground dark:hover:bg-primary-foreground/90',
                    )}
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
