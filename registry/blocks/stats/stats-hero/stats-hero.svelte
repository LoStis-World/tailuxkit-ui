<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsHeroItem = { value: string; label: string };

    export type StatsHeroProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        value?: string;
        label?: string;
        stats?: StatsHeroItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Since we started',
        value = '38M',
        label = 'meals delivered from local kitchens, most of them still warm.',
        stats = [
            { value: '12,400', label: 'restaurants' },
            { value: '28', label: 'cities' },
            { value: '24 min', label: 'average delivery' },
        ],
        class: className,
        ...restProps
    }: StatsHeroProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-hero"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading as="h2" class="mb-6 text-lg font-medium tracking-normal sm:mb-10">
        {title}
    </Heading>
    <dl>
        <div
            class="view-track @container flex flex-col-reverse gap-6 sm:gap-10"
        >
            <dt
                class="max-w-lg text-xl text-pretty text-muted-foreground sm:text-2xl"
            >
                {label}
            </dt>
            <dd
                style:--chars={Math.max(value.length, 2)}
                class="origin-bottom-left font-heading text-[min(30rem,calc(140cqi/var(--chars)))]/[0.8] font-semibold tracking-tighter whitespace-nowrap text-[var(--primary-text,var(--primary))] tabular-nums view-steps [--scale-from:0.45] [--scale-to:1] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-scale] [--view-to:0.44]"
            >
                {value}
            </dd>
        </div>
        <div
            class="mt-14 grid gap-x-8 gap-y-8 border-t border-foreground/20 pt-8 sm:mt-20 sm:auto-cols-fr sm:grid-flow-col"
        >
            {#each stats as stat (stat.label)}
                <div class="flex flex-col-reverse gap-1">
                    <dt class="text-muted-foreground">
                        {stat.label}
                    </dt>
                    <dd
                        class="font-heading text-4xl font-semibold tracking-tight tabular-nums"
                    >
                        {stat.value}
                    </dd>
                </div>
            {/each}
        </div>
    </dl>
</section>
