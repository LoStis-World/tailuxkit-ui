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

    const tones = [
        'text-primary',
        'text-foreground',
        'text-foreground/55',
        'text-foreground/30',
    ];
    const size = $derived(Math.min(9, 36 / items.length));
</script>

<section
    bind:this={ref}
    data-tlxk="stats-rings"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-4xl sm:mb-16">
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
    <div
        class="view-track grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20"
    >
        <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            fill="none"
            class="mx-auto w-full max-w-xl -rotate-90"
        >
            {#each items as item, i (item.label)}
                {const radius = $derived(50 - size * (i * 1.2 + 0.5))}
                {const percent = $derived(
                    Math.min(100, Math.max(0, item.percent)),
                )}
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    stroke-width={size}
                    class="stroke-foreground/8"
                />
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    stroke-width={size}
                    pathLength="100"
                    stroke-dasharray="{percent} 200"
                    style:--draw-from={percent}
                    class={cn(
                        'stroke-current view-steps [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.08] [--view-steps:view-draw] [--view-to:0.46]',
                        tones[i % tones.length],
                    )}
                />
            {/each}
        </svg>
        <dl>
            {#each items as item, i (item.label)}
                <div
                    data-tlxk="stats-rings-item"
                    class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-6 border-t border-foreground/20 py-6 last:border-b sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:py-7"
                >
                    <dt class="order-2 text-pretty text-muted-foreground">
                        {item.label}
                    </dt>
                    <dd
                        class="flex items-center gap-4 font-heading text-5xl/none font-semibold tracking-tighter tabular-nums sm:text-6xl/none"
                    >
                        <span
                            aria-hidden="true"
                            class={cn(
                                'size-4 shrink-0 rounded-full bg-current',
                                tones[i % tones.length],
                            )}
                        ></span>
                        {item.percent}%
                    </dd>
                </div>
            {/each}
        </dl>
    </div>
</section>
