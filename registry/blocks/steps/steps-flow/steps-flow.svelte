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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ol class="flex flex-col gap-10 md:flex-row md:gap-12">
        {#each [...steps, ...(result ? [result] : [])] as step, i (step.title)}
            {const last = $derived(result && i === steps.length)}
            <li
                data-tlxk="steps-flow-step"
                class={cn(
                    'relative flex-1 rounded-[calc(var(--radius)*2)] p-6',
                    last
                        ? 'bg-primary text-primary-foreground'
                        : 'border bg-card',
                )}
            >
                {#if i > 0}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="absolute -top-8 left-1/2 size-6 -translate-x-1/2 rotate-90 text-muted-foreground md:top-1/2 md:-left-9 md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                {/if}
                <span
                    aria-hidden="true"
                    class={cn(
                        'text-xs',
                        last ? 'opacity-80' : 'text-muted-foreground',
                    )}
                >
                    {String(i + 1).padStart(2, '0')}
                </span>
                <Heading
                    as="h3"
                    class="mt-6 mb-0 text-xl font-semibold tracking-tight text-current"
                >
                    {step.title}
                </Heading>
                <p
                    class={cn(
                        'mt-1.5 text-sm text-pretty',
                        last ? 'opacity-90' : 'text-muted-foreground',
                    )}
                >
                    {step.description}
                </p>
            </li>
        {/each}
    </ol>
</section>
