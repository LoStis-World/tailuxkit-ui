<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonSide = {
        title: string;
        items: string[];
    };

    export type ComparisonSplitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        without?: ComparisonSide;
        with?: ComparisonSide;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Why switch',
        title = 'The same month, two ways',
        description = 'What a month of client projects looks like with a spreadsheet, and with Plainboard.',
        without = {
            title: 'With a spreadsheet',
            items: [
                'Task lists copied from the last project and edited by hand',
                'Status updates written one by one, when you remember',
                'Feedback dug out of email threads on Fridays',
                'Missed deadlines noticed weeks later',
            ],
        },
        with: withSide = {
            title: 'With Plainboard',
            items: [
                'Project templates set up the board on their own',
                'Clients get a weekly update without you writing it',
                'Feedback pinned to the page it is about',
                'One list of everything that is overdue',
            ],
        },
        class: className,
        ...restProps
    }: ComparisonSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-split"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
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

    <div
        style:--rows={Math.max(without.items.length, withSide.items.length) + 1}
        class="view-track grid gap-x-1 gap-y-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-2 md:grid-rows-[repeat(var(--rows),auto)] md:gap-y-0"
    >
        <div
            class="bg-muted p-6 sm:p-10 md:row-span-full md:grid md:grid-rows-subgrid"
        >
            <Heading as="h3" class="mb-8 text-2xl/snug">
                {without.title}
            </Heading>
            <ul role="list" class="md:row-[2/-1] md:grid md:grid-rows-subgrid">
                {#each without.items as item (item)}
                    <li
                        class="flex gap-3 border-t py-5 text-pretty border-foreground/12 text-muted-foreground"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            aria-hidden="true"
                            class="mt-0.5 size-5 shrink-0"
                        >
                            <path d="M7 7l10 10M17 7 7 17" />
                        </svg>
                        {item}
                    </li>
                {/each}
            </ul>
        </div>

        <div
            class="bg-primary p-6 text-primary-foreground sm:p-10 md:row-span-full md:grid md:grid-rows-subgrid"
        >
            <Heading as="h3" class="mb-8 text-2xl/snug text-current">
                {withSide.title}
            </Heading>
            <ul role="list" class="md:row-[2/-1] md:grid md:grid-rows-subgrid">
                {#each withSide.items as item, i (item)}
                    <li
                        style:--view-from={0.18 + i * 0.05}
                        style:--view-to={0.32 + i * 0.05}
                        class="flex gap-3 border-t py-5 text-pretty border-current/20 font-medium"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="mt-0.5 size-5 shrink-0"
                        >
                            <path
                                d="M5 12.5 10 17.5 19 7"
                                pathLength="100"
                                stroke-dasharray="100"
                                class="view-steps [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-draw]"
                            />
                        </svg>
                        {item}
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</section>
