<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroMonitorView = {
        value: string;
        label: string;
        title: string;
        description?: string;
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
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
            },
            {
                value: 'meetings',
                label: 'Meetings',
                title: 'Meeting notes',
                description: 'Every call, with the decisions at the top.',
            },
            {
                value: 'drafts',
                label: 'Drafts',
                title: 'Drafts in progress',
                description: 'Half-finished ideas, saved as you type.',
            },
            {
                value: 'shared',
                label: 'Shared',
                title: 'Shared with you',
                description: 'Notebooks your team opened for you this week.',
            },
            {
                value: 'archive',
                label: 'Archive',
                title: 'The archive',
                description: 'Old notes stay searchable and out of the way.',
            },
        ],
        value = $bindable(views[0]?.value),
        actions,
        screen,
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
        class="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if eyebrow}
            <p
                class="mb-6 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
                {eyebrow}
            </p>
        {/if}

        <Heading as="h1" display class="mb-0">{title}</Heading>

        {#if description}
            <p class="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div class="mx-auto mt-16 max-w-4xl px-4 sm:px-6">
        <div
            data-tlxk="hero-monitor-screen"
            class="rounded-[calc(var(--radius)*2)] bg-[oklch(0.22_0_0)] p-2 shadow-2xl ring-1 ring-white/10 sm:p-3"
        >
            <div
                class="grid gap-2 overflow-clip rounded-[calc(var(--radius)*1.25)] bg-background p-2 sm:aspect-video sm:gap-0 sm:p-0"
            >
                <div
                    class="z-20 col-start-1 row-start-1 self-start rounded-(--radius) border bg-card p-1.5 shadow-sm sm:m-3 sm:w-44"
                >
                    <p
                        class="px-3 pt-1 pb-1.5 text-start text-xs font-medium text-muted-foreground"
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
                    class="col-start-1 row-start-2 grid min-h-56 min-w-0 *:[grid-area:1/1] sm:row-start-1"
                >
                    {#each views as view, index (view.value)}
                        <div
                            aria-hidden={index === shown ? undefined : 'true'}
                            data-state={index === shown
                                ? 'active'
                                : view.wipeFrom ||
                                  (index < shown ? 'top' : 'bottom')}
                            style:--monitor-shade="{(index % 5) * 3}%"
                            class="flex min-w-0 flex-col rounded-(--radius) border bg-[color-mix(in_oklab,var(--card),var(--foreground)_var(--monitor-shade))] p-5 text-start [clip-path:inset(0)] data-[state=top]:[clip-path:inset(0_0_100%_0)] data-[state=active]:z-10 data-[state=bottom]:[clip-path:inset(100%_0_0_0)] motion-safe:transition-[clip-path] motion-safe:delay-500 motion-safe:duration-0 motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)] motion-safe:data-[state=active]:delay-0 motion-safe:data-[state=active]:duration-500 sm:rounded-none sm:border-0 sm:ps-52 sm:pt-6"
                        >
                            {#if screen}
                                {@render screen(view, index)}
                            {:else}
                                <p class="font-medium">{view.title}</p>
                                {#if view.description}
                                    <p
                                        class="mt-1 text-sm text-muted-foreground"
                                    >
                                        {view.description}
                                    </p>
                                {/if}
                                <div
                                    aria-hidden="true"
                                    class="mt-6 flex flex-col gap-3"
                                >
                                    {#each { length: 2 + (index % 3) } as _, row (row)}
                                        <div
                                            class="flex items-center gap-3 rounded-[calc(var(--radius)*0.75)] bg-foreground/5 p-3"
                                        >
                                            <div
                                                class="size-8 shrink-0 rounded-md bg-foreground/12"
                                            ></div>
                                            <div
                                                class="flex flex-1 flex-col gap-1.5"
                                            >
                                                <div
                                                    style:width="{70 -
                                                        ((row + index) % 3) *
                                                            15}%"
                                                    class="h-2.5 rounded-full bg-foreground/15"
                                                ></div>
                                                <div
                                                    style:width="{90 -
                                                        ((row * 2 + index) %
                                                            4) *
                                                            10}%"
                                                    class="h-2 rounded-full bg-foreground/8"
                                                ></div>
                                            </div>
                                        </div>
                                    {/each}
                                </div>
                            {/if}
                        </div>
                    {/each}
                </div>
            </div>
        </div>
        <div
            aria-hidden="true"
            class="mx-auto h-10 w-24 bg-[oklch(0.3_0_0)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)] sm:h-14 sm:w-32"
        ></div>
        <div
            aria-hidden="true"
            class="mx-auto h-2 w-44 rounded-t-full bg-[oklch(0.3_0_0)] sm:w-56"
        ></div>
    </div>
</section>
