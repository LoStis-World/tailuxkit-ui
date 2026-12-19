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
                    'YourProject confirms each order and tells customers when it ships.',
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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-16 max-w-2xl text-center">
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

    <ol
        role="list"
        class="grid gap-10 md:grid-cols-[repeat(var(--steps),minmax(0,1fr))] md:gap-8"
    >
        {#each steps as step, i (step.title)}
            <li
                class="relative grid grid-cols-[auto_1fr] content-start gap-x-5 md:grid-cols-1 md:gap-x-0"
            >
                {#if i < steps.length - 1}
                    <span
                        aria-hidden="true"
                        class="absolute top-12 bottom-[-2.5rem] left-5 w-px bg-border md:top-5 md:right-[-2rem] md:bottom-auto md:left-14 md:h-px md:w-auto"
                    ></span>
                {/if}
                <span
                    class="relative grid size-10 place-items-center rounded-full border-2 border-primary bg-background font-semibold text-[var(--primary-text,var(--primary))] tabular-nums"
                >
                    {i + 1}
                </span>
                <div class="md:mt-6">
                    <Heading as="h3" class="mb-0 text-lg/snug">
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
