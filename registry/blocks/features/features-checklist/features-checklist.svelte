<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ChecklistPoint = { title: string; text?: string };

    export type ChecklistGroup = {
        title: string;
        description?: string;
        points: ChecklistPoint[];
    };

    export type FeaturesChecklistProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        groups?: ChecklistGroup[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Security',
        title = 'Your data stays where you put it',
        description = 'What we do to keep calendars, client details and session notes safe, written so you can forward it to your IT person.',
        groups = [
            {
                title: 'Storage',
                description: 'Where your data lives and how it is kept.',
                points: [
                    {
                        title: 'Encrypted at rest',
                        text: 'Every file and database row, with keys we rotate each quarter.',
                    },
                    {
                        title: 'Servers in the EU',
                        text: 'Two data centers in Frankfurt and Amsterdam.',
                    },
                    {
                        title: 'Daily backups',
                        text: 'Kept for 30 days and tested once a month.',
                    },
                ],
            },
            {
                title: 'Access',
                description: 'Who can see what inside your account.',
                points: [
                    {
                        title: 'Roles per person',
                        text: 'Owner, staff and read-only.',
                    },
                    {
                        title: 'Two-step sign-in',
                        text: 'With an app or a security key.',
                    },
                    {
                        title: 'Login history',
                        text: 'Every sign-in with time, device and place.',
                    },
                ],
            },
            {
                title: 'Privacy',
                description: 'What we do and do not do with your data.',
                points: [
                    {
                        title: 'No selling, no ads',
                        text: 'Your data pays for nothing but your account.',
                    },
                    {
                        title: 'Export any time',
                        text: 'Everything as CSV and PDF in one download.',
                    },
                    {
                        title: 'Deleted means deleted',
                        text: 'Removed from backups within 30 days.',
                    },
                ],
            },
        ],
        class: className,
        ...restProps
    }: FeaturesChecklistProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="features-checklist"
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

    <ul role="list" class="mt-12 border-b border-foreground/20 sm:mt-20">
        {#each groups as group (group.title)}
            <li
                data-tlxk="features-checklist-group"
                class="view-track grid gap-8 border-t border-foreground/20 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12 lg:py-14"
            >
                <div>
                    <Heading as="h3" class="mb-0 text-2xl tracking-tight">
                        {group.title}
                    </Heading>
                    {#if group.description}
                        <p
                            class="mt-2 max-w-xs text-pretty text-muted-foreground"
                        >
                            {group.description}
                        </p>
                    {/if}
                </div>
                <ul role="list" class="grid gap-x-8 gap-y-8 sm:grid-cols-3">
                    {#each group.points as point, i (point.title)}
                        <li
                            class="max-sm:grid max-sm:grid-cols-[2.5rem_1fr] max-sm:gap-x-4"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 40 40"
                                fill="none"
                                stroke-width="2.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                style:--view-from={0.12 +
                                    (i / group.points.length) * 0.14}
                                style:--view-to={0.24 +
                                    (i / group.points.length) * 0.14}
                                class="size-10 rounded-full bg-primary/12 max-sm:row-span-2"
                            >
                                <path
                                    d="m12.5 20.5 5 5 10-11"
                                    pathLength="100"
                                    stroke-dasharray="100 200"
                                    class="stroke-[var(--primary-text,var(--primary))] view-steps [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-draw]"
                                />
                            </svg>
                            <p class="font-medium sm:mt-5">
                                {point.title}
                            </p>
                            {#if point.text}
                                <p
                                    class="mt-1 text-pretty text-muted-foreground max-sm:col-start-2"
                                >
                                    {point.text}
                                </p>
                            {/if}
                        </li>
                    {/each}
                </ul>
            </li>
        {/each}
    </ul>
</section>
