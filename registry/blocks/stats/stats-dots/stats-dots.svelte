<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsDotsItem = {
        value: number;
        label: string;
    };

    export type StatsDotsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: StatsDotsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Out of every 100 orders',
        title = 'Most food arrives while it is still hot',
        description = 'Figures from the last twelve months, rounded to whole orders.',
        items = [
            { value: 92, label: 'arrive in under 25 minutes' },
            { value: 64, label: 'come from a kitchen within 2 km' },
            { value: 7, label: 'need a message to the customer' },
        ],
        class: className,
        ...restProps
    }: StatsDotsProps = $props();

    const dots = Array.from({ length: 100 }, (_, i) => i);
</script>

<section
    bind:this={ref}
    data-tlxk="stats-dots"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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
    <dl class="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {#each items as item (item.label)}
            <div data-tlxk="stats-dots-item" class="flex flex-col">
                <dt class="order-3 mt-2 text-pretty text-muted-foreground">
                    {item.label}
                </dt>
                <dd
                    class="order-2 mt-6 font-heading text-5xl font-semibold tracking-tight tabular-nums"
                >
                    {item.value}
                </dd>
                <dd aria-hidden="true" class="order-1">
                    <span class="grid max-w-64 grid-cols-10 gap-1.5">
                        {#each dots as dot (dot)}
                            <span
                                class={cn(
                                    'aspect-square rounded-full',
                                    dot < item.value
                                        ? 'bg-primary'
                                        : 'bg-muted-foreground/20',
                                )}
                            ></span>
                        {/each}
                    </span>
                </dd>
            </div>
        {/each}
    </dl>
</section>
