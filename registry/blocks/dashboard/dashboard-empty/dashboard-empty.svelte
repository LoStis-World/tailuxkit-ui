<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardEmptyOption = {
        title: string;
        text: string;
        href: string;
    };

    export type DashboardEmptyProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        columns?: string[];
        action?: { label: string; href?: string; onclick?: () => void };
        hint?: string;
        actions?: Snippet;
        optionsLabel?: string;
        options?: DashboardEmptyOption[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import * as Card from '@/components/ui/card';
    import * as Empty from '@/components/ui/empty';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'No reading groups yet',
        description = 'Once a group exists, readers can join it and you see who comes, where they meet and what they read.',
        columns = ['Group', 'Meets', 'Readers'],
        action = { label: 'Create the first group', href: '#' },
        hint = 'A name and a day are enough',
        actions,
        optionsLabel = 'Other ways to begin',
        options = [
            {
                title: 'Import a list',
                text: 'A CSV file with one group per line',
                href: '#',
            },
            {
                title: 'Copy from last year',
                text: 'Takes the groups, leaves the readers',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: DashboardEmptyProps = $props();

    const uid = $props.id();
    const ghosts = ['w-3/5', 'w-2/5', 'w-1/2'];
</script>

<section
    bind:this={ref}
    data-tlxk="dashboard-empty"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-6xl p-4 sm:p-6', className)}
>
    <Empty.Header class="max-w-xl items-start text-start">
        <Heading as="h2" id="{uid}-title" class="mb-0 text-2xl">
            {title}
        </Heading>{#if description}<Empty.Description
                class="text-base text-pretty"
            >
                {description}
            </Empty.Description>{/if}
    </Empty.Header>

    <div data-tlxk="dashboard-empty-list" class="mt-8">
        <div
            aria-hidden="true"
            style:--columns={columns.length}
            class="grid grid-cols-[repeat(var(--columns),minmax(0,1fr))] gap-4 px-5 pb-3 text-sm text-muted-foreground"
        >
            {#each columns as column, c (c)}
                <span class="truncate">{column}</span>
            {/each}
        </div>
        <Empty.Root
            class="flex-row flex-wrap items-center justify-start gap-x-4 gap-y-2 rounded-2xl border-2 border-foreground/20 bg-card p-4 text-start @2xl:px-5"
        >
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={action.href} onclick={action.onclick}>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        aria-hidden="true"
                    >
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    {action.label}
                </Button>
            {/if}
            {#if hint}<p class="text-sm text-muted-foreground">{hint}</p>{/if}
        </Empty.Root>
        <div
            aria-hidden="true"
            style:--columns={columns.length}
            class="mask-b-from-0% mask-b-to-100%"
        >
            {#each ghosts.keys() as g (g)}
                <div
                    class="grid h-16 grid-cols-[repeat(var(--columns),minmax(0,1fr))] items-center gap-4 border-b px-5"
                >
                    {#each columns.keys() as c (c)}
                        <span
                            class={cn(
                                'h-2.5 rounded-full bg-foreground/12',
                                ghosts[(g + c) % ghosts.length],
                            )}
                        ></span>
                    {/each}
                </div>
            {/each}
        </div>
    </div>

    {#if options.length}
        <nav aria-labelledby="{uid}-options" class="mt-4">
            <p
                id="{uid}-options"
                class="mb-3 text-sm font-medium text-muted-foreground"
            >
                {optionsLabel}
            </p>
            <ul
                role="list"
                class="grid gap-3 @2xl:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]"
            >
                {#each options as option (option.title)}
                    <li>
                        <Card.Root
                            size="sm"
                            class="group/option relative h-full flex-row items-center justify-between px-(--card-spacing) text-base transition-colors hover:bg-muted has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50"
                        >
                            <div>
                                <a
                                    href={option.href}
                                    class="font-medium outline-none after:absolute after:inset-0"
                                >
                                    {option.title}
                                </a>
                                <p class="text-sm text-muted-foreground">
                                    {option.text}
                                </p>
                            </div>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-5 shrink-0 text-muted-foreground transition-[translate] duration-300 group-hover/option:translate-x-1 motion-reduce:transition-none"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Card.Root>
                    </li>
                {/each}
            </ul>
        </nav>
    {/if}
</section>
