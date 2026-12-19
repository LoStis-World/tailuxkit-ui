<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingLadderPlan = {
        name: string;
        price: string;
        period: string;
        description: string;
        adds: string[];
        href: string;
        variant?: ActionLink['variant'];
        effect?: ActionLink['effect'];
    };

    export type PricingLadderProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        plans?: PricingLadderPlan[];
        stepLabel?: string;
        includesLabel?: string;
        ctaLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Coffee subscription',
        title = 'Start small, step up when you drink more',
        description = 'Every plan has everything from the one below it. Move up or down a step at any time.',
        plans = [
            {
                name: 'Taster',
                price: '€14',
                period: 'a month',
                description: '250 g of a new single origin.',
                adds: ['Roasted to order', 'Free shipping', 'Skip any month'],
                href: '#',
            },
            {
                name: 'Daily',
                price: '€39',
                period: 'a month',
                description: '1 kg, split into two bags.',
                adds: [
                    'Pick your grind',
                    'A second origin to compare',
                    'Tasting notes card',
                ],
                href: '#',
            },
            {
                name: 'Office',
                price: '€99',
                period: 'a month',
                description: '3 kg for a team of ten.',
                adds: [
                    'Grinder on loan',
                    'Delivery on a fixed weekday',
                    'One invoice a quarter',
                ],
                href: '#',
            },
        ],
        stepLabel = 'Step',
        includesLabel = 'Everything in {plan}, plus',
        ctaLabel = 'Choose',
        class: className,
        ...restProps
    }: PricingLadderProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-ladder"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[2fr_3fr]',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <ol role="list" class="relative grid gap-4">
        {#each plans as plan, i (plan.name)}
            <li
                data-tlxk="pricing-ladder-plan"
                style="margin-inline-start: calc({i} * var(--ladder-step, 1.5rem))"
                class="relative rounded-[calc(var(--radius)*2.5)] border bg-card p-6 text-card-foreground max-sm:!ms-0 sm:p-7"
            >
                <div
                    class="flex flex-wrap items-baseline justify-between gap-4"
                >
                    <div>
                        <p class="text-xs text-muted-foreground">
                            {stepLabel}
                            {i + 1}
                        </p>
                        <Heading
                            as="h3"
                            class="mt-1 mb-0 text-2xl font-semibold"
                        >
                            {plan.name}
                        </Heading>
                    </div>
                    <p class="flex items-baseline gap-1.5">
                        <span
                            class="font-heading text-3xl font-semibold tracking-tight tabular-nums"
                        >
                            {plan.price}
                        </span>
                        <span class="text-sm text-muted-foreground">
                            {plan.period}
                        </span>
                    </p>
                </div>
                <p class="mt-2 text-pretty text-muted-foreground">
                    {plan.description}
                </p>
                {#if i > 0}
                    <p class="mt-5 text-sm font-medium">
                        {includesLabel.replace('{plan}', plans[i - 1].name)}
                    </p>
                {/if}
                <ul
                    role="list"
                    class={cn(
                        'grid gap-2 text-sm sm:grid-cols-2',
                        i > 0 ? 'mt-3' : 'mt-5',
                    )}
                >
                    {#each plan.adds as add (add)}
                        <li class="flex gap-2.5">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="mt-0.5 size-4 shrink-0 text-primary"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            {add}
                        </li>
                    {/each}
                </ul>
                <ActionButton
                    href={plan.href}
                    variant={plan.variant ||
                        (i === plans.length - 1 ? 'default' : 'outline')}
                    effect={plan.effect || 'none'}
                    class="mt-6"
                >
                    {ctaLabel}
                    <span class="sr-only">{plan.name}</span>
                </ActionButton>
            </li>
        {/each}
    </ol>
</section>
