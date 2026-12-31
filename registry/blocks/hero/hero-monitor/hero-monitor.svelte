<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroMonitorView = {
        value: string;
        label: string;
        title: string;
        description?: string;
        rows?: { title: string; text?: string }[];
        wipeFrom?: 'top' | 'bottom';
    };

    export type HeroMonitorProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        menuTitle?: string;
        views?: HeroMonitorView[];
        value?: string;
        actions?: Snippet;
        screen?: Snippet<[HeroMonitorView, number]>;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { GlideMenu } from '@/components/glide-menu';

    let {
        ref = $bindable(null),
        eyebrow = 'New: shared notebooks',
        title = 'Every note, one click away',
        description = 'YourProject keeps meeting notes, drafts and lists in one place and shows you the ones that matter today.',
        primary = { label: 'Start writing', href: '#' },
        secondary = { label: 'See how it works', href: '#' },
        menuTitle = 'Notebook',
        views = [
            {
                value: 'today',
                label: 'Today',
                title: 'Three notes for today',
                description:
                    'Stand-up at nine, the draft for Friday and a shopping list.',
                rows: [
                    { title: 'Stand-up', text: 'Nine sharp, by the window.' },
                    {
                        title: 'Draft for Friday',
                        text: 'Two paragraphs still missing.',
                    },
                    {
                        title: 'Shopping list',
                        text: 'Lemons, rice, a bulb for the hall.',
                    },
                ],
            },
            {
                value: 'meetings',
                label: 'Meetings',
                title: 'Meeting notes',
                description: 'Every call, with the decisions at the top.',
                rows: [
                    {
                        title: 'Call with Mina',
                        text: 'We go with the smaller plan.',
                    },
                    {
                        title: 'Budget round',
                        text: 'Next year stays as it is.',
                    },
                    {
                        title: 'Interview notes',
                        text: 'Asked good questions about support.',
                    },
                ],
            },
            {
                value: 'drafts',
                label: 'Drafts',
                title: 'Drafts in progress',
                description: 'Half-finished ideas, saved as you type.',
                rows: [
                    {
                        title: 'Letter to the landlord',
                        text: 'Start with the leaking tap.',
                    },
                    {
                        title: 'Talk for the meetup',
                        text: 'Ten minutes, three examples.',
                    },
                ],
            },
            {
                value: 'shared',
                label: 'Shared',
                title: 'Shared with you',
                description: 'Notebooks your team opened for you this week.',
                rows: [
                    {
                        title: 'Launch plan',
                        text: 'Jonah changed the date this morning.',
                    },
                    {
                        title: 'Studio rules',
                        text: 'Freya added a line about the kiln.',
                    },
                    {
                        title: 'Reading list',
                        text: 'Four new titles since Monday.',
                    },
                ],
            },
            {
                value: 'archive',
                label: 'Archive',
                title: 'The archive',
                description: 'Old notes stay searchable and out of the way.',
                rows: [
                    {
                        title: 'Trip to the coast',
                        text: 'Ferry times and the good bakery.',
                    },
                    {
                        title: 'Old address book',
                        text: 'Moved here in spring.',
                    },
                ],
            },
        ],
        value = $bindable(views[0]?.value),
        actions,
        screen,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroMonitorProps = $props();

    let highlight = $state(value ?? '');

    const shown = $derived(
        Math.max(
            0,
            views.findIndex((view) => view.value === highlight),
        ),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="hero-monitor"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <div
        class="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}

        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div class="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:mt-20">
        <div
            data-tlxk="hero-monitor-screen"
            class="rounded-[calc(var(--radius)*2)] bg-[oklch(0.22_0_0)] p-2 dark:bg-[oklch(0.34_0_0)] shadow-2xl ring-1 ring-white/10 sm:p-3"
        >
            <div
                class="grid gap-2 overflow-clip rounded-[calc(var(--radius)*1.25)] bg-background p-2 lg:aspect-2/1 sm:gap-0 sm:p-0"
            >
                <div
                    class="z-20 col-start-1 row-start-1 self-start rounded-(--radius) border bg-card p-1.5 shadow-sm sm:m-4 sm:w-52"
                >
                    <p
                        class="px-3 pt-1 pb-1.5 text-start text-sm font-medium text-muted-foreground"
                    >
                        {menuTitle}
                    </p>
                    <GlideMenu
                        options={views}
                        bind:value
                        bind:highlight
                        label={menuTitle}
                    />
                </div>
                <div
                    aria-live="polite"
                    class="col-start-1 row-start-2 grid min-h-56 min-w-0 *:col-start-1 *:row-start-1 sm:row-start-1"
                >
                    {#each views as view, index (view.value)}
                        <div
                            aria-hidden={index === shown ? undefined : 'true'}
                            data-state={index === shown
                                ? 'active'
                                : view.wipeFrom ||
                                  (index < shown ? 'top' : 'bottom')}
                            style:--monitor-shade="{(index % 5) * 3}%"
                            class="flex min-w-0 flex-col rounded-(--radius) border bg-[color-mix(in_oklab,var(--card),var(--foreground)_var(--monitor-shade))] p-5 text-start [clip-path:inset(0)] data-[state=top]:[clip-path:inset(0_0_100%_0)] data-[state=active]:z-10 data-[state=bottom]:[clip-path:inset(100%_0_0_0)] motion-safe:transition-[clip-path] motion-safe:delay-700 motion-safe:duration-0 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:data-[state=active]:delay-0 motion-safe:data-[state=active]:duration-700 sm:rounded-none sm:border-0 sm:px-10 sm:ps-66 sm:pt-8"
                        >
                            {#if screen}
                                {@render screen(view, index)}
                            {:else}
                                <p
                                    class="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
                                >
                                    {view.title}
                                </p>
                                {#if view.description}
                                    <p
                                        class="mt-2 text-pretty text-muted-foreground"
                                    >
                                        {view.description}
                                    </p>
                                {/if}
                                {#if view.rows?.length}
                                    <ul
                                        role="list"
                                        class="mt-6 border-t sm:mt-8"
                                    >
                                        {#each view.rows as row (row.title)}
                                            <li class="border-b py-3 sm:py-4">
                                                <p class="font-medium">
                                                    {row.title}
                                                </p>
                                                {#if row.text}
                                                    <p
                                                        class="text-muted-foreground"
                                                    >
                                                        {row.text}
                                                    </p>
                                                {/if}
                                            </li>
                                        {/each}
                                    </ul>
                                {/if}
                            {/if}
                        </div>
                    {/each}
                </div>
            </div>
        </div>
        <div
            aria-hidden="true"
            class="mx-auto h-10 w-24 bg-[oklch(0.3_0_0)] dark:bg-[oklch(0.4_0_0)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)] sm:h-14 sm:w-32"
        ></div>
        <div
            aria-hidden="true"
            class="mx-auto h-2 w-44 rounded-t-full bg-[oklch(0.3_0_0)] dark:bg-[oklch(0.4_0_0)] sm:w-56"
        ></div>
    </div>
</section>
