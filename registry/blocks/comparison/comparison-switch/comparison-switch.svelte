<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonSwitchOption = {
        label: string;
        summary: string;
        tasks: { task: string; time: string }[];
        total: string;
    };

    export type ComparisonSwitchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        totalLabel?: string;
        selected?: number;
        options?: ComparisonSwitchOption[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'One week, three ways',
        title = 'Where the hours go',
        legend = 'Compare with',
        totalLabel = 'Per week',
        selected = 0,
        options = [
            {
                label: 'Spreadsheet',
                summary:
                    'Everything works, as long as you remember to update it.',
                tasks: [
                    {
                        task: 'Updating task status by hand',
                        time: '1 h 40 min',
                    },
                    { task: 'Writing client updates', time: '1 h 30 min' },
                    { task: 'Finding feedback in email', time: '1 h 10 min' },
                    { task: 'Checking what is overdue', time: '40 min' },
                ],
                total: '5 h',
            },
            {
                label: 'Chat threads',
                summary: 'Fast to ask, slow to find anything a week later.',
                tasks: [
                    { task: 'Asking who is on what', time: '1 h' },
                    { task: 'Writing client updates', time: '1 h 20 min' },
                    { task: 'Scrolling for decisions', time: '1 h 30 min' },
                    { task: 'Checking what is overdue', time: '30 min' },
                ],
                total: '4 h 20 min',
            },
            {
                label: 'Plainboard',
                summary: 'The board updates itself and clients read it there.',
                tasks: [
                    { task: 'Moving cards', time: '20 min' },
                    { task: 'Reviewing the Friday update', time: '15 min' },
                    { task: 'Answering pinned feedback', time: '25 min' },
                    { task: 'Checking what is overdue', time: '0 min' },
                ],
                total: '1 h',
            },
        ],
        class: className,
        ...restProps
    }: ComparisonSwitchProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-switch"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <fieldset
        style:--count={options.length}
        class="grid grid-cols-[1fr_repeat(var(--count),auto)_1fr] before:col-[2/-2] before:row-start-1 before:rounded-full before:bg-muted"
    >
        <legend class="sr-only">{legend}</legend>
        {#each options as option, i (option.label)}
            <input
                type="radio"
                name="{uid}-option"
                id="{uid}-{i}"
                checked={i === selected}
                class="sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="comparison-switch-tab"
                style:grid-column={i + 2}
                class="relative z-1 row-start-1 m-1 flex min-h-11 cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-center max-sm:text-sm max-[22.5rem]:px-2 font-medium sm:whitespace-nowrap text-muted-foreground transition-colors duration-300 hover:text-foreground sm:px-6 [:checked+&]:bg-background [:checked+&]:text-foreground [:checked+&]:shadow-xs [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                {option.label}
            </label>
            <div
                data-tlxk="comparison-switch-panel"
                class="col-span-full row-start-2 mt-6 hidden rounded-[calc(var(--radius)*2.5)] bg-muted p-6 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0 sm:p-10 [:checked+label+&]:block"
            >
                <p class="font-medium text-pretty">
                    {option.summary}
                </p>
                <ul
                    role="list"
                    class="mt-6 divide-y divide-foreground/10 border-y border-foreground/10"
                >
                    {#each option.tasks as task (task.task)}
                        <li
                            class="flex items-baseline justify-between gap-4 py-4"
                        >
                            <span>{task.task}</span>
                            <span
                                class="shrink-0 text-muted-foreground tabular-nums"
                            >
                                {task.time}
                            </span>
                        </li>
                    {/each}
                </ul>
                <p class="mt-6 flex items-baseline justify-between gap-4">
                    <span class="font-medium">
                        {totalLabel}
                    </span>
                    <span
                        class="font-heading text-5xl font-semibold tracking-tight tabular-nums"
                    >
                        {option.total}
                    </span>
                </p>
            </div>
        {/each}
    </fieldset>
</section>
