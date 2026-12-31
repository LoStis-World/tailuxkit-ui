<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatItem = {
        value: number;
        label: string;
        description?: string;
        prefix?: string;
        suffix?: string;
        max?: number;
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
            value: 96,
            suffix: '%',
            label: 'Orders on time',
            description: 'At the door within the time we promised at checkout.',
        },
        {
            value: 24,
            suffix: ' min',
            max: 60,
            label: 'From order to door',
            description: 'The average across every city, rain included.',
        },
        {
            value: 31,
            max: 40,
            label: 'Cities on the map',
            description: 'The last nine open before the end of the year.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Last month',
        title = 'Dinner is still hot when it gets there',
        description = 'Three figures we check every morning, each on its own scale.',
        items = defaultItems,
        class: className,
        ...restProps
    }: StatsCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-cards"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-4xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <dl class="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-3">
        {#each items as item (item.label)}
            {const max = $derived(
                item.max ?? (item.suffix?.trim() === '%' ? 100 : undefined),
            )}
            <div
                data-tlxk="stats-cards-item"
                class="view-track flex flex-col overflow-clip rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground sm:p-8"
            >
                <dt class="order-2 mt-4 font-medium">{item.label}</dt>
                <dd
                    class="order-1 font-heading text-7xl/none font-semibold tracking-tighter sm:text-8xl/none"
                >
                    <NumberTicker
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                        class="[&_.number-ticker]:[animation-range:cover_8%_cover_34%] [&_.number-ticker]:[animation-timeline:--view-track] [&_.number-ticker]:[animation-timing-function:cubic-bezier(0.3,0.3,0.3,1)]"
                    />
                </dd>
                {#if item.description}
                    <dd
                        class="order-3 mt-1 max-w-xs text-pretty text-muted-foreground"
                    >
                        {item.description}
                    </dd>
                {/if}
                {#if max}
                    <dd
                        aria-hidden="true"
                        style:--level="{Math.min(
                            Math.max(item.value / max, 0),
                            1,
                        ) * 100}%"
                        class="-order-1 mb-12 flex pt-4 text-sm sm:mb-16 text-muted-foreground tabular-nums"
                    >
                        <span
                            class="relative w-full pt-24 before:absolute before:inset-x-0 before:top-0 before:h-20 before:bg-[linear-gradient(to_right,transparent_1px,currentColor_1px_3px,transparent_3px)] before:bg-[size:8px_100%] before:[background-repeat:round_no-repeat] before:text-foreground/20 after:absolute after:inset-x-0 after:top-0 after:h-20 after:bg-[linear-gradient(to_right,transparent_1px,currentColor_1px_3px,transparent_3px)] after:bg-[size:8px_100%] after:[background-repeat:round_no-repeat] after:text-foreground after:view-steps after:[--clip-from:inset(0_100%_0_0)] after:[--clip-to:inset(0_calc(100%-var(--level))_0_0)] after:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] after:[--view-edge:cover] after:[--view-from:0.08] after:[--view-steps:view-clip] after:[--view-to:0.34] after:[clip-path:inset(0_calc(100%-var(--level))_0_0)]"
                        >
                            <span
                                class="absolute inset-x-0 -top-4 h-24 translate-x-(--level) view-steps before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-primary [--move-from:0_0] [--move-to:var(--level)_0] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.08] [--view-steps:view-move] [--view-to:0.34]"
                            ></span>
                            <span class="flex justify-between">
                                <span>0</span>
                                <span>{item.prefix}{max}{item.suffix}</span>
                            </span>
                        </span>
                    </dd>
                {/if}
            </div>
        {/each}
    </dl>
</section>
