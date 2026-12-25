<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqTabsTopic = {
        label: string;
        items: { question: string; answer: string }[];
    };

    export type FaqTabsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        label?: string;
        topics?: FaqTabsTopic[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Help',
        title = 'Questions, sorted by topic',
        description = 'Pick a topic to see the questions we get most.',
        label = 'Topics',
        topics = [
            {
                label: 'Storage',
                items: [
                    {
                        question: 'What happens when my storage is full?',
                        answer: 'Nothing is deleted. New photos wait on your phone until you free up space or pick a bigger plan.',
                    },
                    {
                        question: 'Do videos count towards my storage?',
                        answer: 'Yes, at their original size. You can choose to keep a smaller copy instead.',
                    },
                ],
            },
            {
                label: 'Sharing',
                items: [
                    {
                        question: 'Can people without an account see an album?',
                        answer: 'Yes, with a link. They can look and download, but not add photos.',
                    },
                    {
                        question: 'Can I stop sharing later?',
                        answer: 'Turn off the link and it stops working at once for everyone.',
                    },
                ],
            },
            {
                label: 'Privacy',
                items: [
                    {
                        question: 'Where are my photos stored?',
                        answer: 'On servers in Frankfurt and Oslo, encrypted at rest.',
                    },
                    {
                        question: 'Do you scan my photos for ads?',
                        answer: 'No. We do not show ads and do not sell data.',
                    },
                ],
            },
            {
                label: 'Billing',
                items: [
                    {
                        question: 'Can I pay yearly?',
                        answer: 'Yes, and a yearly plan costs the same as ten months.',
                    },
                ],
            },
        ],
        class: className,
        ...restProps
    }: FaqTabsProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-tabs"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 text-center">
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
    <div
        role="radiogroup"
        aria-label={label}
        style="--topics: {topics.length}"
        class="grid grid-cols-[repeat(var(--topics),auto)_1fr] gap-x-1.5 max-sm:grid-cols-[repeat(var(--topics),1fr)]"
    >
        {#each topics as topic, t (topic.label)}
            <input
                type="radio"
                name="{uid}-topic"
                id="{uid}-{t}"
                checked={t === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{t}"
                class="row-start-1 cursor-pointer rounded-full px-4 py-2 max-[22.5rem]:px-2 text-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [:checked+&]:bg-foreground [:checked+&]:text-background [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                {topic.label}
            </label>
            <div
                data-tlxk="faq-tabs-panel"
                class="col-span-full row-start-2 mt-6 hidden divide-y border-y [:checked+label+&]:block"
            >
                {#each topic.items as item (item.question)}
                    <details
                        name="{uid}-q"
                        class="group/faq py-5 [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-300 open:details-content:h-auto motion-reduce:details-content:transition-none"
                    >
                        <summary
                            class="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-medium outline-none focus-visible:underline [&::-webkit-details-marker]:hidden"
                        >
                            {item.question}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                aria-hidden="true"
                                class="mt-1.5 size-4 shrink-0 transition-transform group-open/faq:rotate-45 motion-reduce:transition-none"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </summary>
                        <p class="pt-3 text-pretty text-muted-foreground">
                            {item.answer}
                        </p>
                    </details>
                {/each}
            </div>
        {/each}
    </div>
</section>
