<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsCardsStep = {
        title: string;
        description: string;
    };

    export type StepsCardsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        steps?: StepsCardsStep[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'Three steps, no setup call',
        description = 'Most people open their shop within ten minutes of signing up.',
        steps = [
            {
                title: 'Add your details',
                description: 'Your logo, address and shipping rates, once.',
            },
            {
                title: 'Add a product',
                description:
                    'Add a photo, write a line about it and set the price.',
            },
            {
                title: 'Make the first sale',
                description:
                    'A customer pays online and Shopkeep sends you the order.',
            },
        ],
        class: className,
        ...restProps
    }: StepsCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-14 max-w-2xl text-center">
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

    <ol
        role="list"
        class="view-track grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-3"
    >
        {#each steps as step, i (step.title)}
            <li
                class="flex flex-col overflow-clip bg-muted p-6 pb-0 sm:p-8 sm:pb-0 md:min-h-104"
            >
                <Heading as="h3" class="mb-0 text-2xl/snug text-current">
                    {step.title}
                </Heading>
                <p class="mt-2 max-w-xs text-pretty text-muted-foreground">
                    {step.description}
                </p>
                <span
                    aria-hidden="true"
                    data-number={i + 1}
                    style:--view-from={0.14 + (i / steps.length) * 0.26}
                    style:--view-to={0.32 + (i / steps.length) * 0.26}
                    class="relative mt-auto -mb-[0.13em] w-fit pt-10 font-heading text-[11rem]/[0.8] font-bold tracking-tighter text-foreground/10 tabular-nums after:absolute after:inset-x-0 after:top-10 after:text-primary after:content-[attr(data-number)] after:view-steps after:[--clip-from:inset(100%_-10%_0_-10%)] after:[--clip-to:inset(-10%_-10%_0_-10%)] after:[--view-edge:cover] after:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] after:[--view-steps:view-clip]"
                >
                    {i + 1}
                </span>
            </li>
        {/each}
    </ol>
</section>
