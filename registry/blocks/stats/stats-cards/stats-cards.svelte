<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatItem = {
        value: number;
        label: string;
        description?: string;
        prefix?: string;
        suffix?: string;
    };

    export type StatsCardsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: StatItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { NumberTicker } from '@/components/number-ticker';

    const defaultItems: StatItem[] = [
        {
            value: 38,
            suffix: '%',
            label: 'Fewer no-shows',
            description:
                'Studios that turned on text reminders, compared with the month before.',
        },
        {
            value: 6,
            label: 'Hours saved a week',
            description:
                'Less time on the phone confirming and moving appointments.',
        },
        {
            value: 1200,
            label: 'Studios booking with YourProject',
            description: 'Hair, tattoo, yoga and physio, in eleven countries.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Results',
        title = 'What changes after a month',
        description = 'Averages across studios that switched in the last year.',
        items = defaultItems,
        class: className,
        ...restProps
    }: StatsCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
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

    <dl class="mt-12 grid gap-6 md:grid-cols-3">
        {#each items as item (item.label)}
            <div
                class="flex flex-col rounded-3xl border bg-card p-8 text-card-foreground"
            >
                <dt class="order-2 mt-4 font-medium">{item.label}</dt>
                <dd
                    class="order-1 font-heading text-5xl/none font-semibold tracking-tight text-primary"
                >
                    <NumberTicker
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                    />
                </dd>
                {#if item.description}
                    <dd
                        class="order-3 mt-2 text-sm text-pretty text-muted-foreground"
                    >
                        {item.description}
                    </dd>
                {/if}
            </div>
        {/each}
    </dl>
</section>
