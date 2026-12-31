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
    class={cn('mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div class="mb-12 text-center sm:mb-16">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 text-balance text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <div
        role="radiogroup"
        aria-label={label}
        style:--topics={topics.length}
        class="relative grid grid-cols-[repeat(var(--topics),auto)_1fr] [--folder-r:calc(var(--radius)*1.25)] [--folder:color-mix(in_oklab,var(--foreground)_5%,var(--background))] max-sm:grid-cols-[repeat(var(--topics),auto)]"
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
                class="relative row-start-1 -mb-px cursor-pointer rounded-t-(--folder-r) px-2 pt-3 pb-3.5 text-center text-sm font-medium text-muted-foreground transition-colors before:absolute before:right-full before:bottom-px before:hidden before:size-(--folder-r) before:bg-[radial-gradient(circle_at_0_0,transparent_calc(100%/sqrt(2)-0.5px),var(--folder)_calc(100%/sqrt(2)))] after:absolute after:bottom-px after:left-full after:hidden after:size-(--folder-r) after:bg-[radial-gradient(circle_at_100%_0,transparent_calc(100%/sqrt(2)-0.5px),var(--folder)_calc(100%/sqrt(2)))] first-of-type:ms-[calc(var(--folder-r)*2)] last-of-type:max-sm:me-[calc(var(--folder-r)*2)] hover:text-foreground motion-reduce:transition-none sm:px-6 sm:text-base [:checked+&]:z-1 [:checked+&]:bg-(--folder) [:checked+&]:text-foreground [:checked+&]:before:block [:checked+&]:after:block [:focus-visible+&]:outline-2 [:focus-visible+&]:-outline-offset-4 [:focus-visible+&]:outline-ring"
            >
                {topic.label}
            </label>
            <div
                data-tlxk="faq-tabs-panel"
                class="col-span-full row-start-2 hidden divide-y divide-foreground/12 rounded-[calc(var(--folder-r)*2)] bg-(--folder) px-5 py-2 sm:px-10 sm:py-4 [:checked+label+&]:block"
            >
                {#each topic.items as item, i (item.question)}
                    <details
                        name="{uid}-q-{t}"
                        open={i === 0}
                        class="group/faq [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-300 open:details-content:h-auto motion-reduce:details-content:transition-none"
                    >
                        <summary
                            class="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md py-6 font-heading text-[clamp(1.125rem,1rem+0.6vw,1.5rem)]/snug font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                        >
                            {item.question}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                aria-hidden="true"
                                class="size-5 shrink-0 transition-[rotate] duration-300 group-open/faq:rotate-45 motion-reduce:transition-none"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </summary>
                        <p
                            class="max-w-prose pb-7 text-pretty text-muted-foreground"
                        >
                            {item.answer}
                        </p>
                    </details>
                {/each}
            </div>
        {/each}
    </div>
</section>
