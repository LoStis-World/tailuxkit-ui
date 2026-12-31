<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingPosterProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        price?: string;
        period?: string;
        description?: string;
        features?: string[];
        link?: ActionLink | null;
        note?: string;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'One pass for every pool in the city',
        price = '€29',
        period = 'a month',
        description = 'Eleven indoor pools, four lidos and the lake in summer. Swim as often as you like.',
        features = [
            'Open from 6:30',
            'Sauna on weekdays',
            'Bring a child under six for free',
        ],
        link = { label: 'Get the pass', href: '#' },
        note = 'Cancel by the end of any month.',
        effect = 'none',
        class: className,
        ...restProps
    }: PricingPosterProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-poster"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="flex flex-col rounded-[calc(var(--radius)*3)] bg-primary p-6 text-primary-foreground sm:p-12"
    >
        <div class="flex flex-wrap justify-between gap-x-12 gap-y-4">
            <Heading as="h2" class="mb-0 max-w-md text-balance text-current">
                {title}
            </Heading>
            {#if description}
                <p class="max-w-sm text-pretty">{description}</p>
            {/if}
        </div>
        <p class="@container my-8 sm:my-4">
            <span
                data-tlxk="pricing-poster-price"
                style:--chars={Math.max(3, price.length)}
                class="block text-center font-heading text-[min(calc(150cqw/var(--chars)),36rem)]/[0.95] font-bold tracking-tighter whitespace-nowrap tabular-nums"
            >
                {price}
            </span>
            {#if period}
                <span
                    class="block text-center font-heading text-2xl font-semibold sm:text-4xl"
                >
                    {period}
                </span>
            {/if}
        </p>
        <div
            class="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 sm:mt-12"
        >
            {#if features.length}
                <ul role="list" class="grid gap-1.5 font-medium">
                    {#each features as feature (feature)}
                        <li>{feature}</li>
                    {/each}
                </ul>
            {/if}
            {#if link || note}
                <div class="flex flex-col items-start gap-3 sm:items-end">
                    {#if link}
                        <ActionButton
                            size="lg"
                            href={link.href}
                            variant={link.variant}
                            effect={link.effect ?? effect}
                            class={cn(
                                'rounded-full font-semibold focus-visible:ring-background/60',
                                !link.variant &&
                                    'bg-background text-foreground hover:bg-background/90',
                            )}
                        >
                            {link.label}
                        </ActionButton>
                    {/if}
                    {#if note}
                        <p class="text-sm">{note}</p>
                    {/if}
                </div>
            {/if}
        </div>
    </div>
</section>
