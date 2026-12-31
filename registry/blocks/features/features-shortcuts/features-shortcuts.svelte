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

    const board: [string, number?][][] = [
        [
            ['`'],
            ...[...'1234567890-='].map((key): [string] => [key]),
            ['Back', 2],
        ],
        [
            ['Tab', 1.5],
            ...[...'QWERTYUIOP[]'].map((key): [string] => [key]),
            ['\\', 1.5],
        ],
        [
            ['Caps', 1.75],
            ...[...`ASDFGHJKL;'`].map((key): [string] => [key]),
            ['Enter', 2.25],
        ],
        [
            ['Shift', 2.25],
            ...[...'ZXCVBNM,./'].map((key): [string] => [key]),
            ['Shift', 2.75],
        ],
        [
            ['Ctrl', 1.5],
            ['Alt', 1.5],
            ['⌘', 1.5],
            ['Space', 6],
            ['⌘', 1.5],
            ['Alt', 1.5],
            ['Ctrl', 1.5],
        ],
    ];

    const aliases: Record<string, string> = {
        '?': '/',
        ' ': 'Space',
        CMD: '⌘',
        META: '⌘',
        CONTROL: 'Ctrl',
        BACKSPACE: 'Back',
        CAPSLOCK: 'Caps',
    };

    function keyName(key: string): string {
        const upper = key.toUpperCase();

        if (aliases[upper]) {
            return aliases[upper];
        }

        return upper.length === 1
            ? upper
            : upper.charAt(0) + upper.slice(1).toLowerCase();
    }

    function press({ key, target }: KeyboardEvent): void {
        const field =
            target instanceof HTMLElement &&
            (target.isContentEditable ||
                target.matches('input, textarea, select'));

        typed = field ? undefined : key;
    }

    let pointed = $state<number>();
    let typed = $state<string>();

    const active = $derived.by(() => {
        if (typed === undefined) {
            return pointed;
        }

        const index = items.findIndex(
            ({ keys }) => keys.at(-1)?.toUpperCase() === typed?.toUpperCase(),
        );

        return index < 0 ? undefined : index;
    });
    const used = $derived(
        new Set(items.flatMap(({ keys }) => keys.map(keyName))),
    );
    const lit = $derived(
        new Set(
            active === undefined
                ? typed === undefined
                    ? []
                    : [keyName(typed)]
                : items[active].keys.map(keyName),
        ),
    );
</script>

<svelte:window
    onkeydown={press}
    onkeyup={() => (typed = undefined)}
    onblur={() => (typed = undefined)}
/>

<section
    bind:this={ref}
    data-tlxk="features-shortcuts"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-4xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        aria-hidden="true"
        class="mt-12 flex flex-col gap-1 sm:gap-2 rounded-[calc(var(--radius)*3)] bg-foreground/5 p-3 @container sm:mt-16 sm:p-6"
    >
        {#each board as row, r (r)}
            <div class="flex gap-1 sm:gap-2">
                {#each row as [key, width = 1], k (k)}
                    <span
                        data-tlxk="features-shortcuts-key"
                        data-used={used.has(key) || undefined}
                        data-lit={lit.has(key) || undefined}
                        style:flex-grow={width}
                        class="flex h-[7.2cqi] max-h-18 min-w-0 basis-0 items-end overflow-clip rounded-[calc(var(--radius)*0.4)] bg-card/50 p-[0.9cqi] text-[clamp(0.4rem,1.4cqi,0.875rem)]/none text-muted-foreground/70 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-lit:translate-y-0.5 data-lit:bg-primary data-lit:text-primary-foreground data-lit:shadow-none data-used:not-data-lit:bg-card data-used:not-data-lit:font-semibold data-used:not-data-lit:text-foreground data-used:not-data-lit:shadow-[0_2px_0_color-mix(in_oklab,var(--foreground)_18%,transparent)] motion-reduce:transition-none sm:rounded-[calc(var(--radius)*0.8)] dark:not-data-used:not-data-lit:bg-foreground/5 dark:data-used:not-data-lit:bg-foreground/18"
                    >
                        {key}
                    </span>
                {/each}
            </div>
        {/each}
    </div>

    <ul role="list" class="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {#each items as item, i (item.title)}
            <li
                data-tlxk="features-shortcuts-item"
                data-active={active === i || undefined}
                onpointerenter={() => (pointed = i)}
                onpointerleave={() => (pointed = undefined)}
                class="group/shortcut flex gap-5 border-t border-foreground/20 py-7"
            >
                <p
                    class="flex min-w-16 shrink-0 flex-wrap items-center gap-1.5 self-start"
                >
                    {#each item.keys as key, k (k)}
                        {#if k > 0}
                            <span class="text-sm text-muted-foreground">
                                {item.sequence ? thenLabel : '+'}
                            </span>
                        {/if}
                        <kbd
                            class="grid h-9 min-w-9 place-items-center rounded-[calc(var(--radius)*0.8)] border border-foreground/20 px-2 font-sans text-sm font-medium transition-colors duration-300 group-data-active/shortcut:border-primary group-data-active/shortcut:bg-primary group-data-active/shortcut:text-primary-foreground"
                        >
                            {key}
                        </kbd>
                    {/each}
                </p>
                <div>
                    <Heading as="h3" class="mb-0 text-lg/9 tracking-tight">
                        {item.title}
                    </Heading>
                    <p class="text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
