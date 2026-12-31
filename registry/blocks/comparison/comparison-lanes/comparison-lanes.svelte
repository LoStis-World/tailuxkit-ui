<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonLanesLane = {
        label: string;
        highlight?: boolean;
        segments: { label: string; hours: number }[];
    };

    export type ComparisonLanesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        unit?: string;
        lanes?: ComparisonLanesLane[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Admin per project',
        title = 'Less time around the work',
        description = 'Hours spent on admin for a typical six-week client project.',
        unit = 'h',
        lanes = [
            {
                label: 'Spreadsheet and email',
                segments: [
                    { label: 'Setup', hours: 4 },
                    { label: 'Status updates', hours: 9 },
                    { label: 'Feedback rounds', hours: 7 },
                    { label: 'Invoicing prep', hours: 3 },
                ],
            },
            {
                label: 'Chat and a task app',
                segments: [
                    { label: 'Setup', hours: 3 },
                    { label: 'Status updates', hours: 6 },
                    { label: 'Feedback rounds', hours: 5 },
                    { label: 'Invoicing prep', hours: 2 },
                ],
            },
            {
                label: 'Plainboard',
                highlight: true,
                segments: [
                    { label: 'Setup', hours: 1 },
                    { label: 'Status updates', hours: 1.5 },
                    { label: 'Feedback rounds', hours: 3 },
                    { label: 'Invoicing prep', hours: 0.5 },
                ],
            },
        ],
        class: className,
        ...restProps
    }: ComparisonLanesProps = $props();

    const sum = (lane: ComparisonLanesLane): number =>
        lane.segments.reduce((total, segment) => total + segment.hours, 0);

    const longest = $derived(Math.max(1, ...lanes.map(sum)));

    const shades = [
        'text-foreground/55',
        'text-foreground/40',
        'text-foreground/28',
        'text-foreground/16',
    ];

    const highlightShades = [
        'text-primary',
        'text-primary/75',
        'text-primary/50',
        'text-primary/30',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-lanes"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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

    <div class="flex flex-col gap-12">
        {#each lanes as lane (lane.label)}
            <div data-tlxk="comparison-lanes-lane" class="view-track">
                <Heading
                    as="h3"
                    class={cn(
                        'mb-3 flex items-baseline justify-between gap-4 text-lg font-semibold',
                        !lane.highlight && 'text-muted-foreground',
                    )}
                >
                    {lane.label}
                    <span class="text-2xl/none tabular-nums">
                        {sum(lane)}&nbsp;{unit}
                    </span>
                </Heading>
                <div
                    aria-hidden="true"
                    style:width="{(sum(lane) / longest) * 100}%"
                    class="flex h-16 gap-0.5 overflow-clip rounded-[calc(var(--radius)*1.25)] view-steps [--clip-from:inset(0_100%_0_0)] [--clip-to:inset(0)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-clip] [--view-to:0.35]"
                >
                    {#each lane.segments as segment, i (segment.label)}
                        <span
                            style:flex-grow={segment.hours}
                            class={cn(
                                'min-w-0 basis-0 bg-current',
                                (lane.highlight ? highlightShades : shades)[
                                    i % shades.length
                                ],
                            )}
                        ></span>
                    {/each}
                </div>
                <ul
                    role="list"
                    class="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 max-sm:text-sm sm:flex sm:flex-wrap"
                >
                    {#each lane.segments as segment, i (segment.label)}
                        <li
                            class={cn(
                                'flex items-baseline gap-2 before:size-2.5 before:shrink-0 before:rounded-[3px] before:bg-current',
                                (lane.highlight ? highlightShades : shades)[
                                    i % shades.length
                                ],
                            )}
                        >
                            <span class="text-muted-foreground">
                                {segment.label}
                                <span
                                    class="font-medium whitespace-nowrap text-foreground tabular-nums"
                                >
                                    {segment.hours}&nbsp;{unit}
                                </span>
                            </span>
                        </li>
                    {/each}
                </ul>
            </div>
        {/each}
    </div>
</section>
