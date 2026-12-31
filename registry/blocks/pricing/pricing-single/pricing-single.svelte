<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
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
        effect = 'none',
        class: className,
        ...restProps
    }: PricingSingleProps = $props();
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

            <ul role="list" class="mt-10 grid gap-x-8 border-t sm:grid-cols-2">
                {#each features as feature (feature)}
                    <li class="flex gap-3 border-b py-4 text-pretty">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="mt-1 size-4 shrink-0 text-primary"
                        >
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {feature}
                    </li>
                {/each}
            </ul>
        </div>

        <div
            class="flex flex-col items-center justify-center gap-5 border-t bg-muted p-8 text-center sm:p-12 lg:border-t-0 lg:border-l"
        >
            <p class="font-medium">{plan}</p>
            <SegmentedControl
                label="Billing period"
                bind:value={period}
                options={[
                    { value: 'monthly', label: monthlyLabel },
                    { value: 'yearly', label: yearlyLabel },
                ]}
            />
            <div class="grid justify-items-center">
                <p
                    class="font-heading text-8xl/[1.3] font-semibold tracking-tighter tabular-nums"
                >
                    {@render swap(monthly, yearly, true)}
                </p>
                <p class="text-muted-foreground *:justify-items-center">
                    {@render swap(monthlyNote, yearlyNote, false)}
                </p>
            </div>
            <ActionButton
                size="lg"
                href={cta.href}
                variant={cta.variant}
                effect={cta.effect ?? effect}
                class="w-full"
            >
                {cta.label}
            </ActionButton>
            {#if note}
                <p class="text-sm text-muted-foreground">{note}</p>
            {/if}
        </div>
    </div>
</section>
