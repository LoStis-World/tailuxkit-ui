<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesShortcutsItem = {
        keys: string[];
        sequence?: boolean;
        title: string;
        description: string;
    };

    export type FeaturesShortcutsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        thenLabel?: string;
        items?: FeaturesShortcutsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'For busy front desks',
        title = 'Book without touching the mouse',
        description = 'Every common task has a shortcut, so a phone booking takes a few seconds.',
        thenLabel = 'then',
        items = [
            {
                keys: ['N'],
                title: 'New booking',
                description:
                    'Opens the form with the next free slot filled in.',
            },
            {
                keys: ['/'],
                title: 'Find a customer',
                description: 'Search by name, phone or email from anywhere.',
            },
            {
                keys: ['G', 'T'],
                sequence: true,
                title: 'Go to today',
                description: 'Jump back to today’s schedule.',
            },
            {
                keys: ['Shift', 'R'],
                title: 'Reschedule',
                description: 'Move the selected booking and tell the customer.',
            },
            {
                keys: ['C'],
                title: 'Check in',
                description: 'Mark someone as arrived with one key.',
            },
            {
                keys: ['?'],
                title: 'All shortcuts',
                description: 'Shows the full list, in case you forget.',
            },
        ],
        class: className,
        ...restProps
    }: FeaturesShortcutsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="features-shortcuts"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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
    <ul
        role="list"
        class="grid gap-px overflow-clip rounded-[calc(var(--radius)*2.5)] border bg-border sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each items as item (item.title)}
            <li
                data-tlxk="features-shortcuts-item"
                class="flex flex-col gap-6 bg-card p-6"
            >
                <p class="flex items-center gap-1.5">
                    {#each item.keys as key, k (k)}
                        {#if k > 0}
                            <span class="px-0.5 text-xs text-muted-foreground">
                                {item.sequence ? thenLabel : '+'}
                            </span>
                        {/if}
                        <kbd
                            class="grid h-10 min-w-10 place-items-center rounded-[calc(var(--radius)*1.1)] border border-b-[3px] bg-background px-2.5 font-mono text-sm font-medium"
                        >
                            {key}
                        </kbd>
                    {/each}
                </p>
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 text-lg font-semibold tracking-tight"
                    >
                        {item.title}
                    </Heading>
                    <p class="mt-1.5 text-sm text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
