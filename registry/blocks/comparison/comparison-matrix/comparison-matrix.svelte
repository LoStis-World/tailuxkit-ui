<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonMatrixOption = {
        name: string;
        x: number;
        y: number;
        summary: string;
        highlight?: boolean;
    };

    export type ComparisonMatrixProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        xLabel?: string;
        yLabel?: string;
        options?: ComparisonMatrixOption[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Where we fit',
        title = 'Easy on day one, still fine at 200 people',
        description = 'Most tools are either quick to start or built for large teams. We wanted both.',
        xLabel = 'Quick to start',
        yLabel = 'Handles large teams',
        options = [
            {
                name: 'Plainboard',
                x: 82,
                y: 80,
                summary: 'Set up in an afternoon and used by teams of 200.',
                highlight: true,
            },
            {
                name: 'Board app',
                x: 78,
                y: 28,
                summary:
                    'Quick to start, hard to keep track of past 20 people.',
            },
            {
                name: 'Enterprise suite',
                x: 22,
                y: 84,
                summary: 'Built for large teams, with weeks of setup.',
            },
            {
                name: 'Spreadsheet',
                x: 55,
                y: 14,
                summary: 'Everyone knows it, nobody owns it.',
            },
        ],
        class: className,
        ...restProps
    }: ComparisonMatrixProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-matrix"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[2fr_3fr] lg:items-center',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <ul role="list" class="mt-8 grid gap-4">
            {#each options as option (option.name)}
                <li class="flex gap-3">
                    <span
                        aria-hidden="true"
                        class={cn(
                            'mt-1.5 size-3 shrink-0 rounded-full',
                            option.highlight
                                ? 'bg-primary'
                                : 'bg-foreground/60',
                        )}
                    ></span>
                    <span>
                        <span class="font-semibold">{option.name}</span>
                        <span class="text-muted-foreground">
                            {option.summary}
                        </span>
                    </span>
                </li>
            {/each}
        </ul>
    </div>
    <div aria-hidden="true" class="grid grid-cols-[auto_1fr] gap-3">
        <p
            class="self-center font-medium text-muted-foreground [writing-mode:vertical-rl] rotate-180"
        >
            {yLabel} →
        </p>
        <div>
            <div
                data-tlxk="comparison-matrix-plot"
                class="relative aspect-square rounded-[calc(var(--radius)*2.5)] bg-muted"
            >
                <span
                    class="absolute top-0 right-0 size-1/2 rounded-tr-[inherit] bg-primary/12"
                ></span>
                <span
                    class="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-background"
                ></span>
                <span
                    class="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-background"
                ></span>
                {#each options as option (option.name)}
                    <span
                        style="left: {option.x}%; bottom: {option.y}%"
                        class="absolute flex -translate-x-1/2 translate-y-1/2 flex-col items-center gap-1.5"
                    >
                        <span
                            class={cn(
                                'size-5 rounded-full ring-6',
                                option.highlight
                                    ? 'bg-primary ring-primary/20'
                                    : 'bg-foreground/60 ring-foreground/10',
                            )}
                        ></span>
                        <span
                            class={cn(
                                'mt-1 rounded-full bg-background px-3 py-1 text-sm font-medium whitespace-nowrap max-sm:px-2 max-sm:py-0.5 max-sm:text-xs',
                                option.highlight && 'font-semibold',
                            )}
                        >
                            {option.name}
                        </span>
                    </span>
                {/each}
            </div>
            <p class="mt-3 text-center font-medium text-muted-foreground">
                {xLabel} →
            </p>
        </div>
    </div>
</section>
