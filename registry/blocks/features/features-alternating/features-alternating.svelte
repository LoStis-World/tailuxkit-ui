<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeatureLink = { label: string; href: string };

    export type FeatureItem = {
        eyebrow?: string;
        title: string;
        description: string;
        link?: FeatureLink;
        media?: Snippet;
    };

    export type FeaturesAlternatingProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FeatureItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultItems: FeatureItem[] = [
        {
            eyebrow: 'Collect',
            title: 'Every merged pull request, already sorted',
            description:
                'YourProject reads your repositories and groups changes into features, fixes and internal work, using the labels you already set.',
            link: { label: 'Connect a repository', href: '#' },
        },
        {
            eyebrow: 'Write',
            title: 'Release notes your customers understand',
            description:
                'Edit the draft in plain language, hide what only matters to your team and add a screenshot where it helps.',
            link: { label: 'See an example', href: '#' },
        },
        {
            eyebrow: 'Publish',
            title: 'One page, one email, one post',
            description:
                'Publish to your changelog page and send the same update by email and to your community at once.',
            link: { label: 'View integrations', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'From merge to announcement',
        description = 'Three steps, and the second one is optional.',
        items = defaultItems,
        class: className,
        ...restProps
    }: FeaturesAlternatingProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="features-alternating"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto max-w-2xl text-center">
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

    <div class="mt-16 flex flex-col gap-20 sm:gap-28">
        {#each items as item, i (item.title)}
            <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div class={cn(i % 2 === 1 && 'lg:order-last')}>
                    {#if item.eyebrow}
                        <p
                            class="mb-3 tabular-nums text-xs tracking-wider text-muted-foreground uppercase"
                        >
                            {item.eyebrow}
                        </p>
                    {/if}
                    <Heading
                        as="h3"
                        class="mb-0 text-[clamp(1.5rem,1.3rem+0.9vw,2rem)]/[1.2]"
                    >
                        {item.title}
                    </Heading>
                    <p class="mt-4 text-lg text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                    {#if item.link}
                        <a
                            href={item.link.href}
                            class="mt-6 inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
                        >
                            {item.link.label}
                            <span aria-hidden="true">→</span>
                        </a>
                    {/if}
                </div>

                <div>
                    {#if item.media}
                        {@render item.media()}
                    {:else}
                        <div
                            aria-hidden="true"
                            class="flex aspect-4/3 flex-col justify-center gap-3 rounded-2xl border bg-muted/50 p-8"
                        >
                            {#each { length: 4 }, row (row)}
                                <div
                                    class={cn(
                                        'flex items-center gap-3 rounded-lg border bg-card p-3',
                                        row === i % 4 &&
                                            'ring-2 ring-primary/40',
                                    )}
                                >
                                    <div
                                        class="size-6 shrink-0 rounded-md bg-primary/15"
                                    ></div>
                                    <div
                                        class="h-2 rounded-full bg-foreground/15"
                                        style:width="{45 + ((row * 17) % 40)}%"
                                    ></div>
                                </div>
                            {/each}
                        </div>
                    {/if}
                </div>
            </div>
        {/each}
    </div>
</section>
