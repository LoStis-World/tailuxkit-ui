<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogTimelinePost = {
        title: string;
        href: string;
        date: string;
        dateLabel: string;
        readingTime?: string;
    };

    export type BlogTimelineMonth = {
        label: string;
        posts: BlogTimelinePost[];
    };

    export type BlogTimelineProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        months?: BlogTimelineMonth[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Training log',
        title = 'Everything we wrote this autumn',
        months = [
            {
                label: 'November 2026',
                posts: [
                    {
                        title: 'Running in the dark without losing your pace',
                        href: '#',
                        date: '2026-11-24',
                        dateLabel: '24 Nov',
                        readingTime: '6 min read',
                    },
                    {
                        title: 'Why your easy runs feel hard after a race',
                        href: '#',
                        date: '2026-11-09',
                        dateLabel: '9 Nov',
                        readingTime: '4 min read',
                    },
                ],
            },
            {
                label: 'October 2026',
                posts: [
                    {
                        title: 'A ten-week plan for your first half marathon',
                        href: '#',
                        date: '2026-10-28',
                        dateLabel: '28 Oct',
                        readingTime: '9 min read',
                    },
                    {
                        title: 'Shoes, socks or form: what causes blisters',
                        href: '#',
                        date: '2026-10-15',
                        dateLabel: '15 Oct',
                        readingTime: '5 min read',
                    },
                    {
                        title: 'Heart rate zones explained on one page',
                        href: '#',
                        date: '2026-10-02',
                        dateLabel: '2 Oct',
                        readingTime: '7 min read',
                    },
                ],
            },
        ],
        class: className,
        ...restProps
    }: BlogTimelineProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="blog-timeline"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ol role="list" class="grid gap-12">
        {#each months as month (month.label)}
            <li
                data-tlxk="blog-timeline-month"
                class="grid gap-4 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
                <Heading
                    as="h3"
                    class="mb-0 text-sm font-semibold text-muted-foreground sm:sticky sm:top-24 sm:self-start"
                >
                    {month.label}
                </Heading>
                <ul role="list" class="relative grid border-s ps-6">
                    {#each month.posts as post (post.href + post.title)}
                        <li
                            class="group/post relative py-4 before:absolute before:top-6.5 before:-left-[calc(1.5rem+4.5px)] before:size-2 before:rounded-full before:border-2 before:border-background before:bg-muted-foreground before:transition-colors hover:before:bg-primary"
                        >
                            <p class="flex gap-3 text-xs text-muted-foreground">
                                <time datetime={post.date}>
                                    {post.dateLabel}
                                </time>
                                {#if post.readingTime}
                                    <span aria-hidden="true">·</span>
                                    <span>{post.readingTime}</span>
                                {/if}
                            </p>
                            <a
                                href={post.href}
                                class="mt-1 block text-lg font-medium text-pretty underline-offset-4 outline-none group-hover/post:underline focus-visible:underline"
                            >
                                {post.title}
                            </a>
                        </li>
                    {/each}
                </ul>
            </li>
        {/each}
    </ol>
</section>
