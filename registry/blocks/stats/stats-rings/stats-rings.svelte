<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsRingsItem = { percent: number; label: string };

    export type StatsRingsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: StatsRingsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Reliability',
        title = 'Hot food, on time',
        description = 'Measured over every order in the last twelve months.',
        items = [
            { percent: 94, label: 'of orders arrive within the promised time' },
            { percent: 98, label: 'of orders arrive complete' },
            { percent: 87, label: 'of riders are rated five stars' },
            { percent: 72, label: 'of deliveries go by bike or on foot' },
        ],
        class: className,
        ...restProps
    }: StatsRingsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-rings"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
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
    <dl class="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {#each items as item (item.label)}
            <div
                data-tlxk="stats-rings-item"
                class="flex flex-col-reverse items-center justify-end gap-4 text-center"
            >
                <dt class="max-w-48 text-sm text-pretty text-muted-foreground">
                    {item.label}
                </dt>
                <dd
                    style:--percent={Math.min(100, Math.max(0, item.percent))}
                    class="grid size-32 place-items-center rounded-full bg-[conic-gradient(var(--primary)_calc(var(--percent)*1%),color-mix(in_oklab,var(--foreground)_10%,transparent)_0)] sm:size-36"
                >
                    <span
                        class="grid size-[calc(100%-1rem)] place-items-center rounded-full bg-background font-heading text-3xl font-semibold tracking-tight tabular-nums"
                    >
                        {item.percent}%
                    </span>
                </dd>
            </div>
        {/each}
    </dl>
</section>
