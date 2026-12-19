<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsSplitItem = {
        value: string;
        label: string;
    };

    export type StatsSplitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        stats?: StatsSplitItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'In numbers',
        title = 'Small team, steady growth',
        description = 'Six years in, YourProject delivers for restaurants in 28 cities. Here is where we stand today.',
        stats = [
            {
                value: '12,400',
                label: 'restaurants delivering with YourProject',
            },
            {
                value: '€1.8bn',
                label: 'in orders through YourProject last year',
            },
            { value: '24 min', label: 'average time from order to door' },
            { value: '4.8 / 5', label: 'average rating from 3,100 reviews' },
        ],
        class: className,
        ...restProps
    }: StatsSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-20',
        className,
    )}
>
    <div>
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

    <dl
        class="grid grid-cols-2 gap-px overflow-clip rounded-[calc(var(--radius)*2)] border bg-border"
    >
        {#each stats as stat (stat.label)}
            <div class="flex flex-col-reverse gap-2 bg-background p-6 sm:p-8">
                <dt class="text-sm text-pretty text-muted-foreground">
                    {stat.label}
                </dt>
                <dd
                    class="font-heading text-[clamp(1.75rem,1.2rem+2vw,3rem)]/none font-semibold tracking-tight tabular-nums"
                >
                    {stat.value}
                </dd>
            </div>
        {/each}
    </dl>
</section>
