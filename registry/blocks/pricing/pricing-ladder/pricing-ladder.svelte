<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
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
        effect?: ActionButtonEffect;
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
        effect = 'none',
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
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <ol role="list" class="flex flex-col gap-4">
        {#each plans as plan, i (plan.name)}
            <li
                data-tlxk="pricing-ladder-plan"
                style:--i={i}
                style:--plans={plans.length}
                class="rounded-[calc(var(--radius)*2.5)] border bg-card bg-linear-to-r from-[color-mix(in_oklab,var(--primary)_calc(var(--i)/var(--plans)*24%),var(--card))] to-[color-mix(in_oklab,var(--primary)_calc(var(--i)/var(--plans)*24%),var(--card))] px-6 pb-8 text-card-foreground shadow-[0_-8px_24px_rgb(0_0_0/0.06)] sm:ms-[calc(var(--i)*var(--ladder-step,1.5rem))] sm:px-8 lg:[@media(min-height:48rem)]:sticky lg:[@media(min-height:48rem)]:top-[calc(6rem+var(--i)*6rem)] lg:[@media(min-height:48rem)]:mb-[calc((var(--plans)-1-var(--i))*6rem)] lg:[@media(min-height:48rem)]:not-first:mt-[calc((var(--i)-var(--plans))*6rem)] lg:[@media(min-height:48rem)]:first:pb-20"
            >
                <div
                    class="flex min-h-24 flex-wrap items-center gap-x-6 gap-y-2 py-5"
                >
                    <div class="grow">
                        <p class="text-sm text-muted-foreground">
                            {stepLabel}
                            {i + 1}
                        </p>
                        <Heading as="h3" class="mb-0 text-2xl font-semibold">
                            {plan.name}
                        </Heading>
                    </div>
                    <p class="flex items-baseline gap-2">
                        <span
                            class="font-heading text-4xl font-semibold tracking-tight tabular-nums"
                        >
                            {plan.price}
                        </span>
                        <span class="text-muted-foreground">
                            {plan.period}
                        </span>
                    </p>
                    <ActionButton
                        size="lg"
                        href={plan.href}
                        variant={plan.variant ||
                            (i === plans.length - 1 ? 'default' : 'outline')}
                        effect={plan.effect || effect}
                        class="max-sm:w-full"
                    >
                        {ctaLabel}
                        <span class="sr-only">{plan.name}</span>
                    </ActionButton>
                </div>
                <p class="text-pretty text-muted-foreground">
                    {plan.description}
                </p>
                <ul
                    role="list"
                    class="mt-6 divide-y divide-foreground/10 border-t border-foreground/10"
                >
                    {#if i > 0}
                        <li class="py-3 font-medium">
                            {includesLabel.replace('{plan}', plans[i - 1].name)}
                        </li>
                    {/if}
                    {#each plan.adds as add (add)}
                        <li class="flex gap-3 py-3">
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
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            {add}
                        </li>
                    {/each}
                </ul>
            </li>
        {/each}
    </ol>
</section>
