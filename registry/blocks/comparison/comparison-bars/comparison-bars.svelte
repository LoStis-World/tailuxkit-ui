<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonBar = {
        label: string;
        value: number;
        display?: string;
        highlight?: boolean;
    };

    export type ComparisonBarsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        metric?: string;
        bars?: ComparisonBar[];
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Results',
        title = 'Approved two weeks sooner',
        description = 'Average days from the first brief to an approved design, across 1,200 small studios.',
        metric = 'Days until approved',
        bars = [
            {
                label: 'YourProject',
                value: 9,
                display: '9 days',
                highlight: true,
            },
            { label: 'Other project tools', value: 18, display: '18 days' },
            { label: 'Spreadsheet and email', value: 24, display: '24 days' },
            { label: 'Printed feedback rounds', value: 31, display: '31 days' },
        ],
        note = 'Shorter is better. Figures from projects started between January and June 2026.',
        class: className,
        ...restProps
    }: ComparisonBarsProps = $props();

    const max = $derived(Math.max(...bars.map((bar) => bar.value), 1));
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-bars"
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

    <figure>
        <figcaption class="mb-6 text-sm font-medium text-muted-foreground">
            {metric}
        </figcaption>
        <ul role="list" class="flex flex-col gap-5">
            {#each bars as bar (bar.label)}
                <li class="grid gap-2">
                    <div class="flex items-baseline justify-between gap-4">
                        <span
                            class={cn(
                                'font-medium',
                                bar.highlight &&
                                    'text-[var(--primary-text,var(--primary))]',
                            )}
                        >
                            {bar.label}
                        </span>
                        <span
                            class={cn(
                                'text-sm tabular-nums',
                                bar.highlight
                                    ? 'font-semibold'
                                    : 'text-muted-foreground',
                            )}
                        >
                            {bar.display ?? bar.value}
                        </span>
                    </div>
                    <div
                        aria-hidden="true"
                        class="h-3 overflow-clip rounded-full bg-muted"
                    >
                        <div
                            class={cn(
                                'h-full rounded-full',
                                bar.highlight
                                    ? 'bg-primary'
                                    : 'bg-[color-mix(in_oklab,var(--foreground)_25%,var(--muted))]',
                            )}
                            style:width="{(bar.value / max) * 100}%"
                        ></div>
                    </div>
                </li>
            {/each}
        </ul>
        {#if note}
            <p class="mt-6 text-sm text-pretty text-muted-foreground">
                {note}
            </p>
        {/if}
    </figure>
</section>
