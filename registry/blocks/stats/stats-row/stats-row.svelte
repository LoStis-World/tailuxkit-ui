<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatItem = {
        value: number;
        label: string;
        prefix?: string;
        suffix?: string;
    };

    export type StatsRowProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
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
        { value: 12, suffix: 'k', label: 'Restaurants on board' },
        { value: 4, suffix: 'M', label: 'Meals delivered every month' },
        { value: 24, label: 'Minutes from order to door' },
        { value: 98, suffix: '%', label: 'Deliveries on time' },
    ];

    let {
        ref = $bindable(null),
        eyebrow,
        title = 'One month on the road',
        description,
        items = defaultItems,
        class: className,
        ...restProps
    }: StatsRowProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-row"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if title || eyebrow || description}
        <div class="max-w-4xl">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            {#if title}
                <Heading display as="h2" class="mb-0 text-balance">
                    {title}
                </Heading>
            {/if}
            {#if description}
                <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
    {/if}

    <dl
        data-tlxk="stats-row-list"
        class="view-track relative grid gap-y-14 not-first:mt-14 before:absolute before:inset-y-0 before:left-[7px] before:w-px before:bg-foreground/20 after:absolute after:inset-y-0 after:left-[7px] after:w-px after:origin-top after:bg-primary after:view-steps after:[--scale-from:1_0] after:[--scale-to:1] after:[--view-edge:cover] after:[--view-from:0.08] after:[--view-steps:view-scale] after:[--view-to:0.38] sm:not-first:mt-20 lg:auto-cols-fr lg:grid-flow-col lg:gap-x-8 lg:before:inset-x-0 lg:before:top-[7px] lg:before:bottom-auto lg:before:h-px lg:before:w-auto lg:after:inset-x-0 lg:after:top-[7px] lg:after:bottom-auto lg:after:h-px lg:after:w-auto lg:after:origin-left lg:after:[--scale-from:0_1]"
    >
        {#each items as item, i (item.label)}
            <div
                data-tlxk="stats-row-item"
                style:--view-from={0.08 + (i / items.length) * 0.3}
                style:--view-to={0.08 + ((i + 1) / items.length) * 0.3}
                class="relative z-1 flex flex-col-reverse justify-end gap-3 ps-10 before:absolute before:top-0 before:left-0 before:size-[15px] before:rounded-full before:border before:border-foreground/30 before:bg-background after:absolute after:top-0 after:left-0 after:size-[15px] after:rounded-full after:bg-primary after:view-steps after:[--scale-from:0] after:[--scale-to:1] after:[--view-edge:cover] after:[--view-steps:view-scale] lg:ps-0 lg:pt-14"
            >
                <dt class="max-w-48 text-pretty text-muted-foreground">
                    {item.label}
                </dt>
                <dd
                    class="font-heading text-7xl/none font-semibold tracking-tighter xl:text-8xl/none"
                >
                    <NumberTicker
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                        class="[&_.number-ticker]:[animation-range:cover_calc(var(--view-from)*100%)_cover_calc(var(--view-to)*100%)] [&_.number-ticker]:[animation-timeline:--view-track] [&_.number-ticker]:[animation-timing-function:cubic-bezier(0.3,0.3,0.3,1)]"
                    />
                </dd>
            </div>
        {/each}
    </dl>
</section>
