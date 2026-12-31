<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsFlowStep = { title: string; description: string };

    export type StepsFlowProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        steps?: StepsFlowStep[];
        result?: { title: string; description: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How an order travels',
        title = 'From click to doorstep',
        steps = [
            { title: 'Order', description: 'Your customer pays in two taps.' },
            {
                title: 'Pack',
                description: 'You get a packing slip and a label.',
            },
            {
                title: 'Ship',
                description: 'A courier picks it up at your door.',
            },
        ],
        result = {
            title: 'Delivered',
            description: 'Tracking updates go out on their own.',
        },
        class: className,
        ...restProps
    }: StepsFlowProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-flow"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ol
        role="list"
        class="view-track flex flex-col overflow-clip rounded-[calc(var(--radius)*2.5)] [--tip:1.75rem] md:flex-row md:[--tip:2.5rem]"
    >
        {#each [...steps, ...(result ? [result] : [])] as step, i (step.title)}
            {const last = $derived(result && i === steps.length)}
            <li
                data-tlxk="steps-flow-step"
                class={cn(
                    'flex-1 p-6 view-steps [--move-from:0_-2.5rem] [--move-to:0_0] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-move,view-fade] not-first:-mt-[calc(var(--tip)-0.25rem)] not-first:pt-[calc(var(--tip)+1.75rem)] not-last:pb-[calc(var(--tip)+1.5rem)] md:flex md:min-h-72 md:flex-col md:p-8 md:[--move-from:-3rem_0] md:not-first:mt-0 md:not-first:-ml-[calc(var(--tip)-0.25rem)] md:not-first:ps-[calc(var(--tip)+2rem)] md:not-first:pt-8 md:not-last:pe-[calc(var(--tip)+0.75rem)] md:not-last:pb-8',
                    last ? 'bg-primary text-primary-foreground' : 'bg-muted',
                    last
                        ? '[clip-path:polygon(0_0,50%_var(--tip),100%_0,100%_100%,0_100%)] md:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%,var(--tip)_50%)]'
                        : i === 0
                          ? '[clip-path:polygon(0_0,100%_0,100%_calc(100%-var(--tip)),50%_100%,0_calc(100%-var(--tip)))] md:[clip-path:polygon(0_0,calc(100%-var(--tip))_0,100%_50%,calc(100%-var(--tip))_100%,0_100%)]'
                          : '[clip-path:polygon(0_0,50%_var(--tip),100%_0,100%_calc(100%-var(--tip)),50%_100%,0_calc(100%-var(--tip)))] md:[clip-path:polygon(0_0,calc(100%-var(--tip))_0,100%_50%,calc(100%-var(--tip))_100%,0_100%,var(--tip)_50%)]',
                )}
                style:--view-from={0.06 + i * 0.07}
                style:--view-to={0.26 + i * 0.07}
            >
                <span
                    aria-hidden="true"
                    class={cn(
                        'font-medium tabular-nums',
                        last ? 'opacity-80' : 'text-muted-foreground',
                    )}
                >
                    {i + 1}
                </span>
                <Heading
                    as="h3"
                    class="mt-3 mb-0 text-2xl font-semibold tracking-tight text-current md:mt-auto"
                >
                    {step.title}
                </Heading>
                <p
                    class={cn(
                        'mt-1.5 text-pretty',
                        last ? 'opacity-90' : 'text-muted-foreground',
                    )}
                >
                    {step.description}
                </p>
            </li>
        {/each}
    </ol>
</section>
