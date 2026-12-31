<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingColumnsPlan = {
        name: string;
        price: string;
        period?: string;
        description?: string;
        features: string[];
        link: ActionLink;
    };

    export type PricingColumnsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        plans?: PricingColumnsPlan[];
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'More room as the band gets louder',
        description = 'Rehearsal rooms by the month, with a key of your own.',
        plans = [
            {
                name: 'Closet',
                price: '€90',
                period: 'a month',
                description: 'For one person and one amp.',
                features: ['9 m²', 'Two evenings a week'],
                link: { label: 'Rent a closet', href: '#' },
            },
            {
                name: 'Garage',
                price: '€210',
                period: 'a month',
                description: 'For a four-piece with a drum kit.',
                features: ['24 m²', 'Every evening', 'Drum kit in the room'],
                link: { label: 'Rent a garage', href: '#' },
            },
            {
                name: 'Hall',
                price: '€480',
                period: 'a month',
                description: 'For everyone the neighbors complain about.',
                features: [
                    '70 m²',
                    'Day and night',
                    'PA and stage lights',
                    'Loading door for the van',
                ],
                link: { label: 'Rent the hall', href: '#' },
            },
        ],
        effect = 'none',
        class: className,
        ...restProps
    }: PricingColumnsProps = $props();

    const tones = [
        'bg-secondary text-secondary-foreground [--action-fill:color-mix(in_oklab,var(--foreground)_70%,var(--background))] [--button:var(--foreground)] [--button-text:var(--background)]',
        'bg-foreground text-background [--action-fill:color-mix(in_oklab,var(--foreground)_70%,var(--background))] [--button:var(--background)] [--button-text:var(--foreground)]',
        'bg-primary text-primary-foreground [--button:var(--background)] [--button-text:var(--foreground)]',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-columns"
    {...restProps}
    style:--plans={Math.max(2, plans.length)}
    class={cn(
        'grid pt-16 sm:pt-24 lg:auto-rows-[minmax(5rem,auto)] lg:grid-cols-[repeat(var(--plans),minmax(0,1fr))]',
        className,
    )}
>
    <div class="px-4 pb-12 sm:px-8 lg:[grid-area:1/1/auto/var(--plans)]">
        <Heading as="h2" class="mb-0 max-w-2xl text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-4 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    {#each plans as plan, i (plan.name)}
        <article
            data-tlxk="pricing-columns-plan"
            style:--i={i}
            class={cn(
                'flex flex-col gap-10 px-4 py-10 sm:px-8 lg:min-h-112 lg:[grid-area:calc(var(--plans)-var(--i))/calc(var(--i)+1)/calc(var(--plans)+1)]',
                tones[i % tones.length],
            )}
        >
            <div>
                <Heading
                    as="h3"
                    class="mb-0 text-2xl font-semibold text-current"
                >
                    {plan.name}
                </Heading>
                {#if plan.description}
                    <p class="mt-1 text-pretty">{plan.description}</p>
                {/if}
            </div>
            <ul
                role="list"
                class="divide-y divide-current/20 border-y border-current/20"
            >
                {#each plan.features as feature (feature)}
                    <li class="py-2.5 font-medium">{feature}</li>
                {/each}
            </ul>
            <div class="@container mt-auto">
                <p>
                    <span
                        class="block font-heading text-[clamp(4rem,32cqw,9rem)]/none font-bold tracking-tighter tabular-nums"
                    >
                        {plan.price}
                    </span>
                    {#if plan.period}
                        <span class="mt-2 block">{plan.period}</span>
                    {/if}
                </p>
                <ActionButton
                    size="lg"
                    href={plan.link.href}
                    variant={plan.link.variant}
                    effect={plan.link.effect ?? effect}
                    class={cn(
                        'mt-6 w-full rounded-full font-semibold focus-visible:ring-current/60',
                        !plan.link.variant &&
                            'bg-(--button) text-(--button-text) hover:bg-(--button)/90',
                    )}
                >
                    {plan.link.label}
                </ActionButton>
            </div>
        </article>
    {/each}
</section>
