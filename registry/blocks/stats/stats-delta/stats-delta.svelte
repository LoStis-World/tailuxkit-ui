<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsDeltaItem = {
        label: string;
        before: string;
        after: string;
        change: string;
    };

    export type StatsDeltaProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        beforeLabel?: string;
        afterLabel?: string;
        items?: StatsDeltaItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Restaurants after one year',
        title = 'What changes when you deliver with us',
        description = 'Median numbers from 1,200 restaurants that joined last year.',
        beforeLabel = 'Before',
        afterLabel = 'After',
        items = [
            {
                label: 'Orders per week',
                before: '140',
                after: '310',
                change: '+121%',
            },
            {
                label: 'Average basket',
                before: '€24',
                after: '€29',
                change: '+21%',
            },
            {
                label: 'Time to door',
                before: '41 min',
                after: '26 min',
                change: '−37%',
            },
            {
                label: 'Repeat customers',
                before: '18%',
                after: '34%',
                change: '+16 pts',
            },
        ],
        class: className,
        ...restProps
    }: StatsDeltaProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-delta"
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
    <dl class="border-t border-foreground/20">
        {#each items as item (item.label)}
            <div
                data-tlxk="stats-delta-row"
                class="view-track grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-5 border-b border-foreground/20 py-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_7rem] md:py-9"
            >
                <dt class="font-medium">{item.label}</dt>
                <dd
                    class="col-span-2 row-start-2 grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] items-center gap-6 font-heading tracking-tighter whitespace-nowrap tabular-nums md:col-span-1 md:col-start-2 md:row-start-1"
                >
                    <span
                        class="relative justify-self-start text-3xl text-muted-foreground before:absolute before:top-[54%] before:inset-x-0 before:h-0.5 before:origin-left before:bg-foreground before:view-steps before:[--scale-from:0_1] before:[--scale-to:1] before:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] before:[--view-edge:cover] before:[--view-from:0.07] before:[--view-steps:view-scale] before:[--view-to:0.17] sm:text-4xl"
                    >
                        <span class="sr-only">{beforeLabel}:</span>
                        {item.before}
                    </span>
                    <span class="overflow-clip">
                        <span
                            class="block text-5xl/[1.15] font-semibold view-steps [--move-from:0_105%] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.13] [--view-steps:view-move] [--view-to:0.27] sm:text-7xl/[1.15]"
                        >
                            <span class="sr-only">{afterLabel}:</span>
                            {item.after}
                        </span>
                    </span>
                </dd>
                <dd
                    class="col-start-2 row-start-1 justify-self-end font-medium text-[var(--primary-text,var(--primary))] tabular-nums md:col-start-3"
                >
                    {item.change}
                </dd>
            </div>
        {/each}
    </dl>
</section>
