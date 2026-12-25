<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonFiguresSide = {
        label: string;
        value: string;
        unit?: string;
        description?: string;
    };

    export type ComparisonFiguresProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        left?: ComparisonFiguresSide;
        right?: ComparisonFiguresSide;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'How long you wait for a repair',
        left = {
            label: 'Sending it in',
            value: '21',
            unit: 'days',
            description: 'Print a label, find a box, hope for an email.',
        },
        right = {
            label: 'Our workshop',
            value: '2',
            unit: 'days',
            description: 'Drop it off on Monday, pick it up on Wednesday.',
        },
        note,
        class: className,
        ...restProps
    }: ComparisonFiguresProps = $props();
</script>

{#snippet half(side: ComparisonFiguresSide, tone: string)}
    <div
        data-tlxk="comparison-figures-side"
        class={cn(
            '@container flex flex-col justify-between px-4 py-10 sm:px-10 sm:py-14 md:min-h-152',
            tone,
        )}
    >
        <Heading as="h3" class="mb-0 text-2xl font-semibold text-current">
            {side.label}
        </Heading>
        <p
            style:--chars={Math.max(2, side.value.length)}
            class="my-8 flex flex-wrap items-baseline gap-x-[3cqw] font-heading font-bold tracking-tighter"
        >
            <span
                class="text-[min(calc(125cqw/var(--chars)),26rem)]/[0.85] whitespace-nowrap"
            >
                {side.value}
            </span>
            {#if side.unit}
                <span class="text-3xl tracking-tight sm:text-5xl">
                    {side.unit}
                </span>
            {/if}
        </p>
        {#if side.description}
            <p class="max-w-sm text-lg text-pretty md:min-h-[2lh]">
                {side.description}
            </p>
        {/if}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comparison-figures"
    {...restProps}
    class={cn('py-16 sm:py-24', className)}
>
    <Heading
        as="h2"
        class="mb-10 px-4 text-center text-balance sm:mb-14 sm:text-5xl"
    >
        {title}
    </Heading>
    <div class="grid md:grid-cols-2">
        {@render half(left, 'bg-secondary text-secondary-foreground')}
        {@render half(right, 'bg-primary text-primary-foreground')}
    </div>
    {#if note}
        <p class="mt-6 px-4 text-center text-sm text-muted-foreground">
            {note}
        </p>
    {/if}
</section>
