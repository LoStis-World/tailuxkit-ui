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
                        text: 'Two data centres in Frankfurt and Amsterdam.',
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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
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

    <ul role="list" class="mt-12 grid gap-5 md:grid-cols-3">
        {#each groups as group (group.title)}
            <li
                class="flex flex-col rounded-[calc(var(--radius)*1.5)] border bg-card p-6 text-card-foreground"
            >
                <Heading as="h3" class="mb-0 text-lg font-semibold">
                    {group.title}
                </Heading>
                {#if group.description}
                    <p class="mt-1 text-sm text-pretty text-muted-foreground">
                        {group.description}
                    </p>
                {/if}
                <ul role="list" class="mt-6 flex flex-col gap-4 border-t pt-6">
                    {#each group.points as point (point.title)}
                        <li class="grid grid-cols-[1.25rem_1fr] gap-x-3">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="mt-0.5 size-5 text-primary"
                            >
                                <path d="m5 10.5 3 3 7-7" />
                            </svg>
                            <p class="text-sm font-medium">{point.title}</p>
                            {#if point.text}
                                <p
                                    class="col-start-2 mt-0.5 text-sm text-pretty text-muted-foreground"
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
