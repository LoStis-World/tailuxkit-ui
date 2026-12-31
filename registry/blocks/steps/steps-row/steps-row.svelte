<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Step = {
        title: string;
        description: string;
    };

    export type StepsRowProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        steps?: Step[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Getting started',
        title = 'Up and running in an afternoon',
        description = 'Four steps from sign-up to your first order.',
        steps = [
            {
                title: 'Connect payments',
                description:
                    'Card and bank transfer, so every order is paid before you pack it.',
            },
            {
                title: 'Import your products',
                description:
                    'Upload a spreadsheet or copy them over from your old shop.',
            },
            {
                title: 'Open the shop',
                description:
                    'Pick a theme, add your domain and publish. The checkout is ready for you.',
            },
            {
                title: 'Let emails run',
                description:
                    'Shopkeep confirms each order and tells customers when it ships.',
            },
        ],
        class: className,
        ...restProps
    }: StepsRowProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-row"
    style:--steps={steps.length}
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-16 max-w-2xl text-center">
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
        class="view-track grid gap-10 md:grid-cols-[repeat(var(--steps),minmax(0,1fr))] md:gap-8"
    >
        {#each steps as step, i (step.title)}
            <li
                style:--view-from={0.12 + (i / steps.length) * 0.4}
                style:--view-to={0.12 + ((i + 1) / steps.length) * 0.4}
                class="relative grid grid-cols-[auto_1fr] content-start gap-x-5 md:grid-cols-1 md:gap-x-0"
            >
                {#if i < steps.length - 1}
                    <span
                        aria-hidden="true"
                        class="absolute top-14 -bottom-10 left-6 w-0.5 -translate-x-1/2 bg-muted after:absolute after:inset-0 after:origin-top after:bg-primary after:view-steps after:[--scale-from:1_0] after:[--scale-to:1_1] after:[--view-ease:linear] after:[--view-edge:cover] after:[--view-steps:view-scale] md:top-6 md:-right-8 md:bottom-auto md:left-12 md:h-0.5 md:w-auto md:translate-x-0 md:-translate-y-1/2 md:after:origin-left md:after:[--scale-from:0_1]"
                    ></span>
                {/if}
                <span
                    class="relative grid size-12 place-items-center rounded-full bg-primary font-semibold text-primary-foreground tabular-nums"
                >
                    {i + 1}
                </span>
                <div class="md:mt-6">
                    <Heading as="h3" class="mb-0 text-xl/snug">
                        {step.title}
                    </Heading>
                    <p class="mt-2 text-pretty text-muted-foreground">
                        {step.description}
                    </p>
                </div>
            </li>
        {/each}
    </ol>
</section>
