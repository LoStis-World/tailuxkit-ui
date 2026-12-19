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
                label: 'YourProject',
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
        'bg-foreground/16',
        'bg-foreground/12',
        'bg-foreground/8',
        'bg-foreground/5',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-lanes"
    {...restProps}
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12 max-w-2xl">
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

    <div class="flex flex-col gap-8">
        {#each lanes as lane (lane.label)}
            <div data-tlxk="comparison-lanes-lane">
                <Heading
                    as="h3"
                    class={cn(
                        'mb-2 flex items-baseline justify-between gap-4 text-base font-medium',
                        !lane.highlight && 'text-muted-foreground',
                    )}
                >
                    {lane.label}
                    <span class="text-sm tabular-nums">
                        {sum(lane)}&nbsp;{unit}
                    </span>
                </Heading>
                <ul
                    role="list"
                    style:width="{(sum(lane) / longest) * 100}%"
                    class="flex h-11 min-w-24 gap-0.5 overflow-clip rounded-[calc(var(--radius)*1.25)]"
                >
                    {#each lane.segments as segment, i (segment.label)}
                        <li
                            style:flex-grow={segment.hours}
                            class={cn(
                                '@container flex min-w-0 basis-0 items-center text-xs',
                                lane.highlight
                                    ? 'bg-primary text-primary-foreground'
                                    : shades[i % shades.length],
                            )}
                        >
                            <span class="truncate px-2 @max-[4.5rem]:sr-only">
                                {segment.label}
                                <span class="sr-only">
                                    : {segment.hours}
                                    {unit}
                                </span>
                            </span>
                        </li>
                    {/each}
                </ul>
            </div>
        {/each}
    </div>
</section>
