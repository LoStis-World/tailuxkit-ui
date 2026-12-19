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
        title = 'Numbers from last month',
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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    {#if title || eyebrow || description}
        <div class="mx-auto max-w-2xl text-center">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            {#if title}
                <Heading as="h2" class="mb-0">{title}</Heading>
            {/if}
            {#if description}
                <p class="mt-4 text-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
    {/if}

    <dl
        class="mt-12 grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-border"
    >
        {#each items as item (item.label)}
            <div
                class="flex flex-col-reverse items-center justify-end gap-2 px-4 text-center"
            >
                <dt class="text-sm text-pretty text-muted-foreground">
                    {item.label}
                </dt>
                <dd
                    class="font-heading text-[clamp(2.25rem,1.8rem+2vw,3.5rem)]/none font-semibold tracking-tight"
                >
                    <NumberTicker
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                    />
                </dd>
            </div>
        {/each}
    </dl>
</section>
