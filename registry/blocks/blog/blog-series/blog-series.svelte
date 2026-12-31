<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogSeriesPart = {
        title: string;
        excerpt: string;
        href?: string;
        status?: string;
    };

    export type BlogSeriesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        partLabel?: string;
        parts?: BlogSeriesPart[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'A series in five parts',
        title = 'Your first half marathon',
        description = 'From the first easy week to the morning of the race. One part every Tuesday.',
        partLabel = 'Part',
        parts = [
            {
                title: 'Picking a race and a plan',
                excerpt:
                    'How far out to start and how many runs a week you need.',
                href: '#',
            },
            {
                title: 'The long run, slowly',
                excerpt: 'Why the weekend run matters more than any other.',
                href: '#',
            },
            {
                title: 'Eating and drinking on the move',
                excerpt: 'Practice race-day fuel while the stakes are low.',
                href: '#',
            },
            {
                title: 'The taper',
                excerpt:
                    'Two weeks of running less, and how to stay calm about it.',
                status: 'Out on Dec 15',
            },
            {
                title: 'Race morning',
                excerpt: 'Alarm, breakfast, start line.',
                status: 'Out on Dec 22',
            },
        ],
        class: className,
        ...restProps
    }: BlogSeriesProps = $props();

    const published = $derived(parts.filter((part) => part.href).length);
</script>

<section
    bind:this={ref}
    data-tlxk="blog-series"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <div aria-hidden="true" class="mt-8 flex gap-1.5">
            {#each parts as part, i (part.title)}
                <span
                    class={cn(
                        'h-2 flex-1 rounded-full',
                        i < published ? 'bg-primary' : 'bg-foreground/12',
                    )}
                ></span>
            {/each}
        </div>
        <p class="mt-4 text-muted-foreground tabular-nums">
            {published} of {parts.length} published
        </p>
    </div>

    <ol
        class="relative flex flex-col before:absolute before:top-5 before:bottom-5 before:left-5 before:w-px before:bg-border"
    >
        {#each parts as part, i (part.title)}
            <li
                data-tlxk="blog-series-part"
                class="group relative flex gap-5 rounded-[calc(var(--radius)*1.5)] py-5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
            >
                <span
                    aria-hidden="true"
                    class={cn(
                        'relative z-1 grid size-10 shrink-0 place-items-center rounded-full border font-medium tabular-nums',
                        part.href
                            ? 'border-foreground bg-foreground text-background'
                            : 'bg-background text-muted-foreground',
                    )}
                >
                    {i + 1}
                </span>
                <div class="min-w-0 pt-1.5">
                    <p class="text-sm text-muted-foreground">
                        {partLabel}
                        {i + 1}
                        {#if part.status}
                            <span aria-hidden="true" class="mx-1">
                                ·
                            </span>{part.status}
                        {/if}
                    </p>
                    <Heading
                        as="h3"
                        class={cn(
                            'mt-1 mb-0 text-xl font-semibold tracking-tight',
                            !part.href && 'text-muted-foreground',
                        )}
                    >
                        {#if part.href}
                            <a
                                href={part.href}
                                class="outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-size-[100%_1px] motion-reduce:transition-none"
                            >
                                {part.title}
                            </a>
                        {:else}
                            {part.title}
                        {/if}
                    </Heading>
                    <p class="mt-1.5 text-pretty text-muted-foreground">
                        {part.excerpt}
                    </p>
                </div>
            </li>
        {/each}
    </ol>
</section>
