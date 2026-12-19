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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Heading as="h2" class="mb-6 text-base font-medium text-muted-foreground">
        {title}
    </Heading>
    <dl>
        <div
            class="flex flex-col-reverse gap-4 border-b pb-10 lg:flex-row-reverse lg:items-end lg:justify-end lg:gap-10"
        >
            <dt
                class="max-w-sm text-xl text-pretty text-muted-foreground lg:pb-6"
            >
                {label}
            </dt>
            <dd
                class="font-heading text-[clamp(5rem,3rem+12vw,13rem)]/[0.85] font-semibold tracking-tighter text-[var(--primary-text,var(--primary))] tabular-nums"
            >
                {value}
            </dd>
        </div>
        <div class="grid grid-cols-3 gap-4 pt-8">
            {#each stats as stat (stat.label)}
                <div class="flex flex-col-reverse gap-1">
                    <dt class="text-sm text-muted-foreground">{stat.label}</dt>
                    <dd
                        class="font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-4xl"
                    >
                        {stat.value}
                    </dd>
                </div>
            {/each}
        </div>
    </dl>
</section>
