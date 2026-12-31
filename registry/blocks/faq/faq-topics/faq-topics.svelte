<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqTopicsItem = { question: string; answer: string };

    export type FaqTopicsTopic = { label: string; items: FaqTopicsItem[] };

    export type FaqTopicsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        legend?: string;
        topics?: FaqTopicsTopic[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as Accordion from '@/components/accordion';

    let {
        ref = $bindable(null),
        eyebrow = 'Help center',
        title = 'Find your answer by topic',
        description = 'Pick a topic to see the questions people ask about it most.',
        legend = 'Choose a topic',
        topics = [
            {
                label: 'Getting started',
                items: [
                    {
                        question: 'How do I move my photos over?',
                        answer: 'Connect your old cloud or pick a folder on your computer. The upload keeps your albums, dates and places.',
                    },
                    {
                        question: 'Which devices can I use?',
                        answer: 'Phones, tablets and computers. Your library is the same everywhere you sign in.',
                    },
                    {
                        question: 'Do I need to keep the app open?',
                        answer: 'No. Uploads continue in the background and pick up again after a restart.',
                    },
                ],
            },
            {
                label: 'Sharing',
                items: [
                    {
                        question: 'Can people without an account see my album?',
                        answer: 'Yes. Send a link and they can view and download. Only you decide whether they can add photos too.',
                    },
                    {
                        question: 'Can I stop sharing later?',
                        answer: 'Turn the link off and it stops working at once. Photos people already downloaded stay with them.',
                    },
                ],
            },
            {
                label: 'Storage',
                items: [
                    {
                        question: 'What happens when my space runs out?',
                        answer: 'New photos wait on your device until you free up space or move to a larger plan. Nothing is deleted.',
                    },
                    {
                        question: 'Are videos stored in full quality?',
                        answer: 'Yes, in the quality you recorded them, up to 4K.',
                    },
                ],
            },
            {
                label: 'Privacy',
                items: [
                    {
                        question: 'Who can see my photos?',
                        answer: 'Only you, and the people you share an album with. We do not look at your photos or use them to train anything.',
                    },
                    {
                        question: 'Where is my data stored?',
                        answer: 'In two data centers in the EU, with a copy in each.',
                    },
                ],
            },
        ],
        class: className,
        ...restProps
    }: FaqTopicsProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-topics"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    {#if eyebrow}
        <p class="mb-3 text-sm font-medium text-muted-foreground">{eyebrow}</p>
    {/if}
    <Heading as="h2" class="mb-0">{title}</Heading>
    {#if description}
        <p class="mt-4 max-w-xl text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <fieldset
        style:--topics={topics.length}
        class="relative mt-12 flex flex-wrap items-start gap-x-6 gap-y-1 sm:mt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:grid-rows-[repeat(var(--topics),auto)_1fr] lg:gap-x-16 lg:gap-y-2"
    >
        <legend class="sr-only">{legend}</legend>
        {#each topics as topic, i (topic.label)}
            <input
                type="radio"
                name="{uid}-topic"
                id="{uid}-{i}"
                checked={i === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="faq-topics-tab"
                class="flex w-fit cursor-pointer items-start gap-1.5 rounded-md py-1 font-heading text-[clamp(1.5rem,1rem+2.6vw,3.25rem)]/[1.1] font-medium tracking-tight text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none lg:col-start-1 [:checked+&]:text-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                <span
                    class="decoration-primary decoration-[0.06em] underline-offset-[0.18em] [:checked+label>&]:underline"
                >
                    {topic.label}
                </span>
                <span
                    class="mt-[0.35em] inline-block font-sans text-sm/none font-normal tracking-normal tabular-nums"
                >
                    {topic.items.length}
                </span>
            </label>
            <div
                data-tlxk="faq-topics-panel"
                class="order-1 mt-6 hidden basis-full lg:order-none lg:col-start-2 lg:row-span-full lg:mt-0 [:checked+label+&]:block transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0"
            >
                <Accordion.Root
                    defaultOpen={0}
                    duration={400}
                    indicator="plus"
                    class="[&_summary]:py-5 [&_summary]:text-lg sm:[&_summary]:text-xl"
                >
                    {#each topic.items as item (item.question)}
                        <Accordion.Item title={item.question}>
                            <p class="max-w-prose pb-2 text-lg">
                                {item.answer}
                            </p>
                        </Accordion.Item>
                    {/each}
                </Accordion.Root>
            </div>
        {/each}
    </fieldset>
</section>
