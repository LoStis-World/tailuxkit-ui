<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqItem = { question: string; answer: string };

    export type FaqCenteredProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FaqItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as Accordion from '@/components/accordion';

    const defaultItems: FaqItem[] = [
        {
            question: 'Can I bring photos from my old cloud?',
            answer: 'Yes. Connect your old account and YourProject copies everything over. Albums, dates and places come along in one go.',
        },
        {
            question: 'What happens when my trial ends?',
            answer: 'Nothing is charged until you pick a plan. Your photos stay visible, and you can still download everything.',
        },
        {
            question: 'Does my family need an account?',
            answer: 'No. Share an album as a link and they can look and add their own photos. No sign-up, no password.',
        },
        {
            question: 'Which devices does it work on?',
            answer: 'Phones and tablets with iOS or Android, plus a desktop app for Windows and macOS.',
        },
        {
            question: 'Can I cancel at any time?',
            answer: 'Yes, from the billing page, effective at the end of the period you paid for.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'FAQ',
        title = 'Questions we hear a lot',
        description = 'Something missing? Write to us and a person answers, usually the same day.',
        items = defaultItems,
        class: className,
        ...restProps
    }: FaqCenteredProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-centered"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="text-center">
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

    <Accordion.Root type="multiple" class="mt-12">
        {#each items as item (item.question)}
            <Accordion.Item title={item.question}>
                {item.answer}
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</section>
