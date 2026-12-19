<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingLink = { label: string; href: string };

    export type PricingSingleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        plan?: string;
        monthly?: string;
        yearly?: string;
        features?: string[];
        cta?: ActionLink;
        note?: string;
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

    let {
        ref = $bindable(null),
        eyebrow = 'One plan',
        title = 'Everything, for one price',
        description = 'No tiers to compare and no features held back. Add as many rooms and staff as your studio needs.',
        plan = 'YourProject for studios',
        monthly = '€39',
        yearly = '€32',
        features = [
            'Unlimited bookings and clients',
            'Deposits and card payments',
            'Text reminders, 500 a month',
            'Sync with Google, Outlook and Apple Calendar',
            'Up to ten staff accounts',
            'Help from a real person, same day',
        ],
        cta = { label: 'Start 14-day trial', href: '#' },
        note = 'No card needed for the trial.',
        period = $bindable('monthly'),
        monthlyLabel = 'Monthly',
        yearlyLabel = 'Yearly',
        monthlyNote = 'per month',
        yearlyNote = 'per month, billed yearly',
        class: className,
        ...restProps
    }: PricingSingleProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-single"
    {...restProps}
    class={cn(
        'group/pricing mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div
        class="grid overflow-clip rounded-3xl border bg-card text-card-foreground lg:grid-cols-[1.4fr_1fr]"
    >
        <div class="p-8 sm:p-12">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}

            <ul class="mt-8 grid gap-3 text-sm sm:grid-cols-2">
                {#each features as feature (feature)}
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
        </div>

        <div
            class="flex flex-col items-center justify-center gap-6 border-t bg-muted/40 p-8 text-center sm:p-12 lg:border-t-0 lg:border-l"
        >
            <p class="text-sm font-medium">{plan}</p>
            <SegmentedControl
                label="Billing period"
                size="sm"
                bind:value={period}
                options={[
                    { value: 'monthly', label: monthlyLabel },
                    { value: 'yearly', label: yearlyLabel },
                ]}
            />
            <p class="flex flex-col items-center gap-1">
                <span
                    class="font-heading text-5xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:hidden"
                >
                    {monthly}
                </span>
                <span
                    class="font-heading hidden text-5xl font-semibold tracking-tight tabular-nums group-has-[[value=yearly]:checked]/pricing:inline"
                >
                    {yearly}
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
                href={cta.href}
                variant={cta.variant}
                effect={cta.effect ?? 'none'}
                size="lg"
                class="w-full"
            >
                {cta.label}
            </ActionButton>
            {#if note}
                <p class="text-xs text-muted-foreground">{note}</p>
            {/if}
        </div>
    </div>
</section>
