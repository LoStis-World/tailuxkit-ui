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
                    'A customer pays online and YourProject sends you the order.',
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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-14 max-w-2xl text-center">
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

    <ol role="list" class="grid gap-6 md:grid-cols-3">
        {#each steps as step, i (step.title)}
            <li
                class="relative overflow-clip rounded-[calc(var(--radius)*2)] border bg-card p-6 pt-28 text-card-foreground sm:p-8 sm:pt-32"
            >
                <span
                    aria-hidden="true"
                    class="absolute top-2 right-5 font-heading text-[7rem]/none font-bold text-transparent [-webkit-text-stroke:2px_color-mix(in_oklab,var(--primary)_55%,transparent)] tabular-nums"
                >
                    {i + 1}
                </span>
                <Heading as="h3" class="mb-0 text-xl/snug text-current">
                    {step.title}
                </Heading>
                <p class="mt-2 text-pretty text-muted-foreground">
                    {step.description}
                </p>
            </li>
        {/each}
    </ol>
</section>
