<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonScoreRow = {
        label: string;
        scores: number[];
    };

    export type ComparisonScoreProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        caption?: string;
        options?: string[];
        highlight?: number;
        max?: number;
        outOfLabel?: string;
        rows?: ComparisonScoreRow[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Scored by 40 project leads',
        title = 'How the tools stack up',
        description = 'Each team ran the same project for a month and scored what mattered to them.',
        caption = 'Average scores out of five, per tool and criterion',
        options = ['Plainboard', 'Board app', 'Spreadsheet'],
        highlight = 0,
        max = 5,
        outOfLabel = 'out of',
        rows = [
            { label: 'Getting the team started', scores: [5, 4, 3] },
            { label: 'Seeing who is overloaded', scores: [5, 2, 1] },
            { label: 'Planning a few months ahead', scores: [4, 2, 3] },
            { label: 'Reports for the client', scores: [4, 1, 4] },
            { label: 'Price for 20 people', scores: [4, 3, 5] },
        ],
        class: className,
        ...restProps
    }: ComparisonScoreProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-score"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <div class="relative overflow-x-auto">
        <table class="w-full min-w-2xl border-collapse text-left">
            <caption class="sr-only">{caption}</caption>
            <thead>
                <tr>
                    <td class="py-3"></td>
                    {#each options as option, o (option)}
                        <th
                            scope="col"
                            class={cn(
                                'px-5 pt-5 pb-4 font-semibold',
                                o === highlight &&
                                    'rounded-t-[calc(var(--radius)*2)] bg-muted text-[var(--primary-text,var(--primary))]',
                            )}
                        >
                            {option}
                        </th>
                    {/each}
                </tr>
            </thead>
            <tbody>
                {#each rows as row (row.label)}
                    <tr class="border-t">
                        <th
                            scope="row"
                            class="py-6 pe-4 font-medium text-pretty"
                        >
                            {row.label}
                        </th>
                        {#each row.scores as score, o (o)}
                            <td
                                class={cn(
                                    'px-5 py-6',
                                    o === highlight && 'bg-muted',
                                )}
                            >
                                <span aria-hidden="true" class="flex gap-1">
                                    {#each Array.from({ length: max }, (_, i) => i) as pip (pip)}
                                        <span
                                            class={cn(
                                                'h-3 w-6 rounded-full',
                                                pip < score
                                                    ? o === highlight
                                                        ? 'bg-primary'
                                                        : 'bg-foreground/55'
                                                    : 'bg-foreground/12',
                                            )}
                                        ></span>
                                    {/each}
                                </span>
                                <span class="sr-only">
                                    {score}
                                    {outOfLabel}
                                    {max}
                                </span>
                            </td>
                        {/each}
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</section>
