<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollGrainsGroup = {
        label: string;
        value: number;
        highlight?: boolean;
    };

    export type ScrollGrainsStep = {
        title: string;
        text?: string;
        groups: ScrollGrainsGroup[];
    };

    export type ScrollGrainsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        unit?: string;
        grain?: number;
        steps?: ScrollGrainsStep[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { GrainChart } from '@/components/grain-chart';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The studio in 2026',
        title = 'Who comes to the pottery studio',
        unit = 'One grain is one member.',
        grain = 1,
        steps = [
            {
                title: 'Every year brings more hands',
                text: '640 people have a shelf with us. A third of them joined this year.',
                groups: [
                    { label: '2023', value: 90 },
                    { label: '2024', value: 140 },
                    { label: '2025', value: 190 },
                    { label: '2026', value: 220, highlight: true },
                ],
            },
            {
                title: 'Most live around the corner',
                text: 'The same 640 people, sorted by where they live. More than half walk here from the north side or the harbour.',
                groups: [
                    { label: 'North side', value: 210, highlight: true },
                    { label: 'Harbour', value: 180, highlight: true },
                    { label: 'Old town', value: 150 },
                    { label: 'Elsewhere', value: 100 },
                ],
            },
            {
                title: 'The first piece is usually a cup',
                text: 'Sorted by the first thing they made. Five in eight began with a cup.',
                groups: [
                    { label: 'A cup', value: 400, highlight: true },
                    { label: 'A bowl', value: 170 },
                    { label: 'A sculpture', value: 70 },
                ],
            },
        ],
        class: className,
        ...restProps
    }: ScrollGrainsProps = $props();

    let active = $state(0);

    const shown = $derived(steps[Math.min(active, steps.length - 1)]);

    function follow(node: HTMLElement) {
        let destroy: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/scroll-timeline.js').then(({ scrollTimeline }) => {
            if (!cancelled) {
                ({ destroy } = scrollTimeline(node, {
                    steps: steps.length,
                    reducedMotion: 'run',
                    onStep: (step) => (active = step),
                }));
            }
        });

        return () => {
            cancelled = true;
            destroy?.();
        };
    }
</script>

<section
    bind:this={ref}
    data-tlxk="scroll-grains"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-3 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
    </div>
    <div
        {@attach follow}
        class="lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16"
    >
        <div
            aria-hidden="true"
            class="sticky top-0 z-1 bg-background pt-6 pb-4 lg:order-2 lg:flex lg:h-svh lg:items-center lg:py-0"
        >
            <div class="w-full">
                {#if shown}
                    <GrainChart
                        groups={shown.groups}
                        {grain}
                        class="h-[46svh] lg:h-[min(62svh,34rem)]"
                    />
                {/if}
                {#if unit}
                    <p
                        class="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground sm:text-sm"
                    >
                        <span class="size-2 rounded-full bg-muted-foreground/60"
                        ></span>
                        {unit}
                    </p>
                {/if}
            </div>
        </div>
        <ol role="list">
            {#each steps as step, i (i)}
                <li
                    class="flex min-h-[70svh] flex-col justify-center lg:min-h-svh"
                >
                    <Heading as="h3" class="mb-0 text-balance">
                        {step.title}
                    </Heading>
                    {#if step.text}
                        <p
                            class="mt-4 text-lg text-pretty text-muted-foreground"
                        >
                            {step.text}
                        </p>
                    {/if}
                    <dl class="sr-only">
                        {#each step.groups as group (group.label)}
                            <div>
                                <dt>{group.label}</dt>
                                <dd>{group.value}</dd>
                            </div>
                        {/each}
                    </dl>
                </li>
            {/each}
        </ol>
    </div>
</section>
