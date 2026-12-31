<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingAmountOption = {
        label: string;
        price: string;
        perUnit: string;
        note?: string;
    };

    export type PricingAmountProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        legend?: string;
        period?: string;
        selected?: number;
        options?: PricingAmountOption[];
        features?: string[];
        link?: ActionLink | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Subscription',
        title = 'Pick how much coffee you drink',
        description = 'One plan, sized to your cup count. Change it or pause it from your account at any time.',
        legend = 'Bags per month',
        period = 'a month',
        selected = 1,
        options = [
            { label: '1 bag', price: '€14', perUnit: '€14 per bag' },
            {
                label: '2 bags',
                price: '€26',
                perUnit: '€13 per bag',
                note: 'Most popular',
            },
            { label: '4 bags', price: '€48', perUnit: '€12 per bag' },
            {
                label: '8 bags',
                price: '€88',
                perUnit: '€11 per bag',
                note: 'For offices',
            },
        ],
        features = [
            'Roasted the week it ships',
            'Free shipping',
            'Skip or pause any month',
        ],
        link = { label: 'Start the subscription', href: '#' },
        effect = 'none',
        class: className,
        ...restProps
    }: PricingAmountProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-amount"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 text-center">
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
    <div class="rounded-[calc(var(--radius)*3)] border bg-card p-6 sm:p-10">
        <fieldset
            style:--count={options.length}
            class="relative isolate grid grid-cols-[repeat(var(--count),minmax(0,1fr))] [anchor-scope:--pricing-amount] before:absolute before:-z-1 before:hidden before:rounded-full before:bg-foreground before:[inset:anchor(--pricing-amount_top,0)_anchor(--pricing-amount_right,0)_anchor(--pricing-amount_bottom,0)_anchor(--pricing-amount_left,0)] supports-[anchor-scope:--a]:before:block motion-safe:before:transition-[inset] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            <legend class="mx-auto mb-4 font-medium">{legend}</legend>
            {#each options as option, i (option.label)}
                <input
                    type="radio"
                    name="{uid}-amount"
                    id="{uid}-{i}"
                    checked={i === selected}
                    class="sr-only"
                />
                <label
                    for="{uid}-{i}"
                    data-tlxk="pricing-amount-option"
                    style:grid-column={i + 1}
                    class="row-start-1 grid min-h-12 cursor-pointer place-items-center rounded-full px-2 text-center text-sm font-medium transition-colors hover:text-muted-foreground sm:text-base [:checked+&]:text-background [:checked+&]:[anchor-name:--pricing-amount] not-supports-[anchor-scope:--a]:[:checked+&]:bg-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
                >
                    {option.label}
                </label>
                <div
                    data-tlxk="pricing-amount-price"
                    class="invisible col-span-full col-start-1 row-start-2 mt-6 overflow-clip text-center opacity-0 mask-y-from-90% motion-safe:transition-[opacity,visibility] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:*:translate-y-1/3 motion-safe:*:transition-[translate] motion-safe:*:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:*:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:has-[~:checked]:*:-translate-y-1/3 [:checked+label+&]:visible [:checked+label+&]:opacity-100 motion-safe:[:checked+label+&]:*:translate-y-0"
                >
                    <div class="py-4">
                        <p
                            class="font-heading text-8xl/none font-semibold tracking-tighter tabular-nums sm:text-9xl/none"
                        >
                            {option.price}
                        </p>
                        <p class="mt-3 text-muted-foreground">
                            {period}, {option.perUnit}
                        </p>
                        <p
                            class="mt-1 min-h-6 font-medium text-[var(--primary-text,var(--primary))]"
                        >
                            {option.note}
                        </p>
                    </div>
                </div>
            {/each}
        </fieldset>
        {#if link}
            <ActionButton
                size="lg"
                href={link.href}
                variant={link.variant}
                effect={link.effect ?? effect}
                class={cn(
                    'mt-6 w-full rounded-full font-semibold',
                    !link.variant &&
                        'bg-primary text-primary-foreground hover:bg-primary/90',
                )}
            >
                {link.label}
            </ActionButton>
        {/if}
        {#if features.length}
            <ul
                role="list"
                class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted-foreground"
            >
                {#each features as feature (feature)}
                    <li class="flex items-center gap-2">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4 shrink-0 text-foreground"
                        >
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {feature}
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
</section>
