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
        eyebrow = 'Help centre',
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
                        answer: 'In two data centres in the EU, with a copy in each.',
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

    <fieldset class="flex flex-wrap justify-center gap-2">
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
                class="cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [:checked+&]:border-foreground [:checked+&]:bg-foreground [:checked+&]:text-background [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                {topic.label}
                <span class="ms-1 tabular-nums opacity-60">
                    {topic.items.length}
                </span>
            </label>
            <div
                data-tlxk="faq-topics-panel"
                class="order-1 mt-8 hidden basis-full [:checked+label+&]:block"
            >
                <Accordion.Root type="multiple">
                    {#each topic.items as item (item.question)}
                        <Accordion.Item title={item.question}>
                            {item.answer}
                        </Accordion.Item>
                    {/each}
                </Accordion.Root>
            </div>
        {/each}
    </fieldset>
</section>
