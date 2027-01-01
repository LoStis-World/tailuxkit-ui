<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentChangelogChange = {
        kind: 'new' | 'better' | 'fixed';
        text: string;
    };

    export type ContentChangelogRelease = {
        version: string;
        date: string;
        title: string;
        text?: string;
        changes: ContentChangelogChange[];
    };

    export type ContentChangelogProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        releases?: ContentChangelogRelease[];
        newLabel?: string;
        betterLabel?: string;
        fixedLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Changelog',
        title = 'What changed in Ebb',
        description = 'The latest version is open. Older ones unfold when you need them.',
        releases = [
            {
                version: '3.2',
                date: 'March 9, 2026',
                title: 'Two harbors on one screen',
                text: 'If you leave from one place and arrive at another, you can now see both tides side by side.',
                changes: [
                    {
                        kind: 'new',
                        text: 'Compare two harbors on the same day',
                    },
                    { kind: 'new', text: 'A widget for the lock screen' },
                    {
                        kind: 'better',
                        text: 'Warnings arrive ten minutes earlier when the wind is from the south',
                    },
                    {
                        kind: 'fixed',
                        text: 'The clock change in March no longer shifts low water by an hour',
                    },
                ],
            },
            {
                version: '3.1',
                date: 'January 20, 2026',
                title: 'Works without a signal',
                changes: [
                    {
                        kind: 'new',
                        text: 'Seven days of tides stay on the phone',
                    },
                    { kind: 'better', text: 'The app opens in half the time' },
                ],
            },
            {
                version: '3.0',
                date: 'November 4, 2025',
                title: 'Corrected for the wind',
                changes: [
                    {
                        kind: 'new',
                        text: 'Every height now includes wind and air pressure',
                    },
                    {
                        kind: 'fixed',
                        text: 'Harbor names with accents show up in the search',
                    },
                ],
            },
        ],
        newLabel = 'New',
        betterLabel = 'Better',
        fixedLabel = 'Fixed',
        class: className,
        ...restProps
    }: ContentChangelogProps = $props();

    const kinds = $derived({
        new: { label: newLabel, class: 'bg-primary text-primary-foreground' },
        better: { label: betterLabel, class: 'bg-foreground/10' },
        fixed: {
            label: fixedLabel,
            class: 'text-muted-foreground ring-1 ring-foreground/15 ring-inset',
        },
    });
</script>

<section
    bind:this={ref}
    data-tlxk="content-changelog"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">{description}</p>
        {/if}
    </div>

    <ol role="list" class="mt-12 border-b sm:mt-16">
        {#each releases as release, r (r)}
            <li data-tlxk="content-changelog-release" class="border-t">
                <details
                    open={r === 0}
                    class="group/release [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip open:details-content:h-auto motion-safe:details-content:transition-[height,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                >
                    <summary
                        class="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-8 gap-y-1 rounded-[calc(var(--radius)*1.25)] py-6 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:grid-cols-[14rem_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden"
                    >
                        <p
                            class="col-span-2 flex items-baseline gap-3 text-muted-foreground tabular-nums md:col-span-1"
                        >
                            <span class="font-semibold text-foreground">
                                {release.version}
                            </span>
                            {release.date}
                        </p>
                        <Heading as="h3" class="mb-0">{release.title}</Heading>
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.75"
                            stroke-linecap="round"
                            class="size-5 self-center text-muted-foreground"
                        >
                            <path d="M5 12h14" />
                            <path
                                d="M12 5v14"
                                class="origin-center group-open/release:scale-y-0 motion-safe:transition-[scale] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                            />
                        </svg>
                    </summary>
                    <div class="max-w-2xl pb-10 md:ms-64">
                        {#if release.text}
                            <p class="mb-6 text-pretty text-muted-foreground">
                                {release.text}
                            </p>
                        {/if}
                        <ul role="list" class="grid gap-3.5">
                            {#each release.changes as change, c (c)}
                                <li
                                    class="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-4"
                                >
                                    <span
                                        class={cn(
                                            'rounded-full py-1 text-center text-xs font-medium',
                                            kinds[change.kind].class,
                                        )}
                                    >
                                        {kinds[change.kind].label}
                                    </span>
                                    <span class="text-pretty">
                                        {change.text}
                                    </span>
                                </li>
                            {/each}
                        </ul>
                    </div>
                </details>
            </li>
        {/each}
    </ol>
</section>
