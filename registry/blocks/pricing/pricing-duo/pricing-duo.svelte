<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingDuoPlan = {
        name: string;
        price: string;
        period: string;
        description: string;
        features: string[];
        link: ActionLink;
    };

    export type PricingDuoProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        left?: PricingDuoPlan;
        right?: PricingDuoPlan;
        divider?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Two ways to buy',
        title = 'Once, or every month',
        left = {
            name: 'Single bag',
            price: '€16',
            period: 'per bag',
            description: 'Try a roast without committing to anything.',
            features: [
                'Any roast in the shop',
                'Ships in two days',
                'Shipping €4.50',
            ],
            link: { label: 'Shop the roasts', href: '#' },
        },
        right = {
            name: 'Subscription',
            price: '€13',
            period: 'per bag',
            description: 'A new roast every month, chosen by our roasters.',
            features: [
                'Roasted the week it ships',
                'Free shipping',
                'Skip or pause any month',
            ],
            link: { label: 'Subscribe', href: '#' },
        },
        divider = 'or',
        class: className,
        ...restProps
    }: PricingDuoProps = $props();
</script>

{#snippet plan(item: PricingDuoPlan, highlight: boolean)}
    <div
        class={cn(
            'flex flex-col p-8 sm:p-10',
            highlight ? 'bg-foreground text-background' : 'bg-card',
        )}
    >
        <Heading as="h3" class="mb-0 text-lg font-semibold text-current">
            {item.name}
        </Heading>
        <p class="mt-1 text-sm text-pretty opacity-75">{item.description}</p>
        <p class="mt-8">
            <span
                class="font-heading text-6xl font-semibold tracking-tight tabular-nums"
            >
                {item.price}
            </span>
            <span class="ms-1 opacity-75">{item.period}</span>
        </p>
        <ul role="list" class="mt-8 mb-10 flex flex-col gap-2.5 text-sm">
            {#each item.features as feature (feature)}
                <li class="flex items-center gap-2.5">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-4 shrink-0"
                    >
                        <path d="m5 12 5 5 9-10" />
                    </svg>
                    {feature}
                </li>
            {/each}
        </ul>
        <div class="mt-auto">
            <ActionButton
                href={item.link.href}
                variant={item.link.variant}
                effect={item.link.effect ?? 'none'}
                class={cn(
                    'h-11 w-full rounded-full px-5 font-semibold',
                    item.link.variant === 'link' && 'text-current',
                    highlight && 'focus-visible:ring-background/60',
                    !item.link.variant &&
                        (highlight
                            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                            : 'border-border bg-transparent text-foreground hover:bg-muted'),
                )}
            >
                {item.link.label}
            </ActionButton>
        </div>
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="pricing-duo"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12 text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div
        class="relative grid overflow-clip rounded-[calc(var(--radius)*3)] border md:grid-cols-2"
    >
        {@render plan(left, false)}
        <span
            aria-hidden="true"
            class="absolute top-1/2 left-1/2 z-1 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-background text-xs text-muted-foreground uppercase"
        >
            {divider}
        </span>
        {@render plan(right, true)}
    </div>
</section>
