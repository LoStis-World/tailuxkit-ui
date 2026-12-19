<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonVersusRow = {
        label: string;
        left: string;
        right: string;
    };

    export type ComparisonVersusProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        left?: string;
        right?: string;
        versus?: string;
        rows?: ComparisonVersusRow[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Side by side',
        title = 'Spreadsheet or YourProject',
        left = 'Spreadsheet',
        right = 'YourProject',
        versus = 'vs',
        rows = [
            {
                label: 'Starting a project',
                left: 'Copy last tab, rename',
                right: 'Pick a template',
            },
            {
                label: 'Client updates',
                left: 'Written by hand',
                right: 'Sent every Friday',
            },
            {
                label: 'Feedback',
                left: 'Spread over email',
                right: 'Pinned to the page',
            },
            {
                label: 'Overdue work',
                left: 'Found by scrolling',
                right: 'One list, sorted',
            },
            {
                label: 'Time per week',
                left: 'About 5 hours',
                right: 'About 1 hour',
            },
        ],
        class: className,
        ...restProps
    }: ComparisonVersusProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-versus"
    {...restProps}
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <div
        aria-hidden="true"
        class="mb-2 grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8"
    >
        <p
            class="text-end text-lg font-semibold text-muted-foreground sm:text-2xl"
        >
            {left}
        </p>
        <span
            class="grid size-12 place-items-center rounded-full border bg-background text-xs text-muted-foreground uppercase"
        >
            {versus}
        </span>
        <p
            class="text-lg font-semibold text-[var(--primary-text,var(--primary))] sm:text-2xl"
        >
            {right}
        </p>
    </div>

    <dl
        class="relative before:absolute before:inset-y-0 before:left-1/2 before:hidden before:w-px before:bg-border sm:before:block"
    >
        {#each rows as row (row.label)}
            <div
                data-tlxk="comparison-versus-row"
                class="relative grid grid-cols-2 gap-x-4 border-b py-5 text-center sm:gap-x-8"
            >
                <dt
                    class="col-span-2 mb-2 justify-self-center rounded-full bg-muted px-3 py-0.5 text-xs font-medium text-muted-foreground sm:relative sm:z-1"
                >
                    {row.label}
                </dt>
                <dd
                    class="text-end text-pretty text-muted-foreground sm:text-lg"
                >
                    <span class="sr-only">{left}:</span>
                    {row.left}
                </dd>
                <dd class="text-start font-medium text-pretty sm:text-lg">
                    <span class="sr-only">{right}:</span>
                    {row.right}
                </dd>
            </div>
        {/each}
    </dl>
</section>
