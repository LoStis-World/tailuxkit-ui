<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsWeeksItem = {
        title: string;
        description?: string;
        from: number;
        to: number;
        when: string;
        highlight?: boolean;
    };

    export type StepsWeeksProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        unit?: string;
        steps?: StepsWeeksItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How long it takes',
        title = 'Your garden in eight weeks',
        description = 'Some work overlaps, so you see progress in every week.',
        unit = 'Week',
        steps = [
            {
                title: 'Visit and plan',
                description: 'We measure, you say what you want to keep.',
                from: 1,
                to: 2,
                when: 'Week 1 to 2',
            },
            {
                title: 'Ground and paths',
                description: 'Old paving goes, new edges come in.',
                from: 2,
                to: 5,
                when: 'Week 2 to 5',
            },
            {
                title: 'Water and light',
                description: 'Pipes and cables, before anything is planted.',
                from: 4,
                to: 6,
                when: 'Week 4 to 6',
            },
            {
                title: 'Planting day',
                description: 'You are welcome to bring boots.',
                from: 7,
                to: 7,
                when: 'Week 7',
                highlight: true,
            },
            {
                title: 'First check',
                description: 'We replace what did not take.',
                from: 8,
                to: 8,
                when: 'Week 8',
            },
        ],
        class: className,
        ...restProps
    }: StepsWeeksProps = $props();

    const weeks = $derived(
        Math.min(52, Math.max(1, ...steps.map((step) => step.to || 1))),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="steps-weeks"
    {...restProps}
    style:--weeks={weeks}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <div
        aria-hidden="true"
        class="mb-3 flex items-baseline text-muted-foreground tabular-nums md:ms-[22rem]"
    >
        {#each { length: weeks }, i (i)}
            <span class="flex-1 text-center">
                {#if i === 0}<span class="max-md:hidden">{unit}</span>{/if}
                {i + 1}
            </span>
        {/each}
    </div>
    <ol role="list" class="border-b">
        {#each steps as step (step.title)}
            <li
                data-tlxk="steps-weeks-item"
                data-highlight={step.highlight || undefined}
                class="view-track group grid gap-x-8 gap-y-3 border-t py-4 md:grid-cols-[20rem_minmax(0,1fr)] md:py-0"
            >
                <div class="md:py-5">
                    <div class="flex items-baseline justify-between gap-4">
                        <Heading
                            as="h3"
                            class="mb-0 text-lg/snug font-semibold"
                        >
                            {step.title}
                        </Heading>
                        <p class="shrink-0 text-muted-foreground tabular-nums">
                            {step.when}
                        </p>
                    </div>
                    {#if step.description}
                        <p class="text-pretty text-muted-foreground">
                            {step.description}
                        </p>
                    {/if}
                </div>
                <div
                    aria-hidden="true"
                    class="grid grid-cols-[repeat(var(--weeks),minmax(0,1fr))] items-center bg-[repeating-linear-gradient(90deg,var(--border)_0_1px,transparent_1px_calc(100%/var(--weeks)))] py-2"
                >
                    <span
                        style:grid-column="{Math.max(1, step.from || 1)} / {Math.max(
                            1,
                            step.from || 1,
                            step.to || 1,
                        ) + 1}"
                        class="h-10 rounded-[calc(var(--radius)*1.25)] bg-foreground view-steps [--clip-from:inset(0_100%_0_0_round_calc(var(--radius)*1.25))] [--clip-to:inset(0_0_0_0_round_calc(var(--radius)*1.25))] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-clip] [--view-to:0.35] group-data-highlight:bg-primary md:h-14"
                    ></span>
                </div>
            </li>
        {/each}
    </ol>
</section>
