<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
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
        effect?: ActionButtonEffect;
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
        effect = 'none',
        class: className,
        ...restProps
    }: PricingDuoProps = $props();
</script>

{#snippet plan(item: PricingDuoPlan, highlight: boolean)}
    <div
        class={cn(
            'relative flex flex-col p-6 sm:p-10 lg:p-12',
            highlight
                ? 'bg-foreground text-background max-md:pt-14'
                : 'bg-card max-md:pb-14',
        )}
    >
        {#if highlight && divider}
            <span
                aria-hidden="true"
                class="absolute top-0 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-background font-medium text-foreground md:top-1/2 md:left-0"
            >
                {divider}
            </span>
        {/if}
        <Heading as="h3" class="mb-0 text-2xl font-semibold text-current">
            {item.name}
        </Heading>
        <p class="mt-1 text-pretty opacity-75">{item.description}</p>
        <p class="mt-8">
            <span
                class="font-heading text-7xl font-semibold tracking-tighter sm:text-8xl tabular-nums"
            >
                {item.price}
            </span>
            <span class="ms-1 opacity-75">{item.period}</span>
        </p>
        <ul
            role="list"
            class="mt-10 mb-10 divide-y divide-current/15 border-y border-current/15"
        >
            {#each item.features as feature (feature)}
                <li class="py-3.5">{feature}</li>
            {/each}
        </ul>
        <div class="mt-auto">
            <ActionButton
                size="lg"
                href={item.link.href}
                variant={item.link.variant}
                effect={item.link.effect ?? effect}
                class={cn(
                    'w-full rounded-full font-semibold',
                    item.link.variant === 'link' && 'text-current',
                    highlight && 'focus-visible:ring-background/60',
                    !item.link.variant &&
                        (highlight
                            ? 'bg-primary text-primary-foreground [--action-fill-text:var(--foreground)] [--action-fill:var(--background)] hover:bg-primary/90'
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
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12 text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div
        class="grid overflow-clip rounded-[calc(var(--radius)*3)] border md:grid-cols-2"
    >
        {@render plan(left, false)}
        {@render plan(right, true)}
    </div>
</section>
