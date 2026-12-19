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
        description = 'What a month of client projects looks like with a spreadsheet, and with YourProject.',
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
            title: 'With YourProject',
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
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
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

    <div class="grid gap-6 md:grid-cols-2">
        <div class="rounded-[calc(var(--radius)*2)] border bg-muted p-6 sm:p-8">
            <Heading as="h3" class="mb-6 text-lg/snug text-muted-foreground">
                {without.title}
            </Heading>
            <ul role="list" class="flex flex-col gap-4">
                {#each without.items as item (item)}
                    <li class="flex gap-3 text-pretty text-muted-foreground">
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
            class="rounded-[calc(var(--radius)*2)] border border-[color-mix(in_oklab,var(--primary)_40%,var(--border))] bg-card p-6 text-card-foreground shadow-[0_20px_40px_-24px_color-mix(in_oklab,var(--primary)_45%,transparent)] sm:p-8"
        >
            <Heading as="h3" class="mb-6 text-lg/snug text-current">
                {withSide.title}
            </Heading>
            <ul role="list" class="flex flex-col gap-4">
                {#each withSide.items as item (item)}
                    <li class="flex gap-3 text-pretty">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="mt-0.5 size-5 shrink-0 text-[var(--primary-text,var(--primary))]"
                        >
                            <path d="M5 12.5 10 17.5 19 7" />
                        </svg>
                        {item}
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</section>
