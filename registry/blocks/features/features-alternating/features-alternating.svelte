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
            eyebrow: 'Ask',
            title: 'Clients pick a time themselves',
            description:
                'Share one link. It shows the hours you are free and takes the request while you are with someone else.',
            link: { label: 'See a booking page', href: '#' },
        },
        {
            eyebrow: 'Confirm',
            title: 'You say yes with one tap',
            description:
                'The request waits in your inbox with the client, the service and the deposit. One tap sends the confirmation.',
            link: { label: 'How confirming works', href: '#' },
        },
        {
            eyebrow: 'Arrive',
            title: 'The week fills up on its own',
            description:
                'Reminders go out the day before, and a freed slot is offered to the next person on the list.',
            link: { label: 'View the calendar', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'From first message to full week',
        description = 'Three steps, and you only do the one in the middle.',
        items = defaultItems,
        class: className,
        ...restProps
    }: FeaturesAlternatingProps = $props();
</script>

{#snippet placeholder(index: number)}
    <div
        aria-hidden="true"
        class="grid aspect-4/3 place-items-center rounded-[calc(var(--radius)*3)] bg-foreground/6 p-6 sm:p-10"
    >
        {#if index % 3 === 0}
            <div class="flex w-full max-w-sm flex-col gap-3">
                <span
                    class="h-14 w-3/4 rounded-3xl rounded-es-md bg-card dark:bg-foreground/15"
                ></span>
                <span
                    class="h-20 w-2/3 rounded-3xl rounded-es-md bg-card dark:bg-foreground/15"
                ></span>
                <span
                    class="h-14 w-1/2 self-end rounded-3xl rounded-ee-md bg-primary"
                ></span>
            </div>
        {:else if index % 3 === 1}
            <div
                class="flex w-full max-w-xs flex-col gap-4 rounded-[calc(var(--radius)*2)] bg-card p-6 dark:bg-foreground/8"
            >
                <span class="size-12 rounded-full bg-foreground/10"></span>
                <span class="h-3 w-3/4 rounded-full bg-foreground/15"></span>
                <span class="h-3 w-1/2 rounded-full bg-foreground/10"></span>
                <span class="mt-4 h-12 rounded-full bg-primary"></span>
            </div>
        {:else}
            <div class="grid w-full max-w-md grid-cols-5 gap-2 sm:gap-3">
                {#each { length: 15 }, slot (slot)}
                    <span
                        class={cn(
                            'aspect-square rounded-[calc(var(--radius)*0.9)]',
                            slot === 8
                                ? 'bg-primary'
                                : 'bg-card dark:bg-foreground/15',
                        )}
                    ></span>
                {/each}
            </div>
        {/if}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-alternating"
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

    <ol role="list" class="mt-14 grid gap-20 sm:mt-20 lg:gap-0">
        {#each items as item, i (item.title)}
            <li
                data-tlxk="features-alternating-item"
                data-side={i % 2 === 0 ? 'end' : 'start'}
                class="group/row"
            >
                {#if i > 0}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        fill="none"
                        class="view-track hidden h-48 w-full stroke-primary group-data-[side=end]/row:-scale-x-100 lg:block"
                    >
                        <path
                            d="M76 0C76 62 24 38 24 100"
                            stroke-width="2"
                            vector-effect="non-scaling-stroke"
                            class="view-steps [--clip-from:inset(0_0_100%_0)] [--clip-to:inset(0)] [--view-ease:linear] [--view-edge:cover] [--view-from:0.1] [--view-steps:view-clip] [--view-to:0.42]"
                        />
                    </svg>
                {/if}
                <div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
                    <div class="group-data-[side=start]/row:lg:order-last">
                        {#if item.eyebrow}
                            <p class="mb-3 text-muted-foreground">
                                {item.eyebrow}
                            </p>
                        {/if}
                        <Heading as="h3" class="mb-0 text-balance">
                            {item.title}
                        </Heading>
                        <p
                            class="mt-5 max-w-md text-pretty text-muted-foreground"
                        >
                            {item.description}
                        </p>
                        {#if item.link}
                            <a
                                href={item.link.href}
                                class="group/link mt-6 inline-flex items-center gap-2 rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {item.link.label}
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    class="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                                >
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </a>
                        {/if}
                    </div>
                    <div>
                        {#if item.media}
                            {@render item.media()}
                        {:else}
                            {@render placeholder(i)}
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ol>
</section>
