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
        options = ['YourProject', 'Board app', 'Spreadsheet'],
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
    class={cn('mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 max-w-2xl">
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
    <div class="relative overflow-x-auto">
        <table class="w-full min-w-xl border-collapse text-left text-sm">
            <caption class="sr-only">{caption}</caption>
            <thead>
                <tr class="border-b">
                    <td class="py-3"></td>
                    {#each options as option, o (option)}
                        <th
                            scope="col"
                            class={cn(
                                'px-3 py-3 font-semibold',
                                o === highlight && 'text-primary',
                            )}
                        >
                            {option}
                        </th>
                    {/each}
                </tr>
            </thead>
            <tbody>
                {#each rows as row (row.label)}
                    <tr class="border-b">
                        <th
                            scope="row"
                            class="py-4 pr-4 font-normal text-pretty"
                        >
                            {row.label}
                        </th>
                        {#each row.scores as score, o (o)}
                            <td
                                class={cn(
                                    'px-3 py-4',
                                    o === highlight && 'bg-primary/5',
                                )}
                            >
                                <span aria-hidden="true" class="flex gap-1">
                                    {#each Array.from({ length: max }, (_, i) => i) as pip (pip)}
                                        <span
                                            class={cn(
                                                'h-2 w-4 rounded-full',
                                                pip < score
                                                    ? o === highlight
                                                        ? 'bg-primary'
                                                        : 'bg-foreground/70'
                                                    : 'bg-muted-foreground/20',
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
