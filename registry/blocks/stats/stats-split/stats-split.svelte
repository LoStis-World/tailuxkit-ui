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
        description = 'Six years in, we deliver for restaurants in 28 cities. Here is where we stand today.',
        stats = [
            {
                value: '12,400',
                label: 'restaurants deliver with us',
            },
            {
                value: '€1.8bn',
                label: 'in orders last year',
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
        'mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-20',
        className,
    )}
>
    <div class="self-start lg:sticky lg:top-28">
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

    <dl class="grid gap-14 sm:gap-20">
        {#each stats as stat (stat.label)}
            <div
                data-tlxk="stats-split-item"
                class="view-track flex flex-col-reverse gap-3"
            >
                <dt class="text-pretty text-muted-foreground">
                    {stat.label}
                </dt>
                <dd
                    class="font-heading text-[clamp(4rem,2rem+8vw,9rem)]/none font-semibold tracking-tighter whitespace-nowrap tabular-nums view-steps [--ink-from:color-mix(in_oklab,var(--foreground)_18%,transparent)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.08] [--view-steps:view-ink] [--view-to:0.3]"
                >
                    {stat.value}
                </dd>
            </div>
        {/each}
    </dl>
</section>
