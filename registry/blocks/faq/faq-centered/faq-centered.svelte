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

{#snippet marker()}
    <span
        aria-hidden="true"
        class="relative grid size-9 place-items-center rounded-full border border-foreground/15 text-foreground transition-[rotate,background-color,border-color,color] duration-300 ease-out group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground before:absolute before:h-[1.5px] before:w-3.5 before:rounded-full before:bg-current after:absolute after:h-3.5 after:w-[1.5px] after:rounded-full after:bg-current motion-reduce:transition-none sm:size-11 sm:before:w-4 sm:after:h-4"
    ></span>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="faq-centered"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div class="mx-auto max-w-3xl text-center">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mx-auto mt-6 max-w-xl text-balance text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <Accordion.Root
        defaultOpen={0}
        duration={400}
        indicator={marker}
        class="mt-14 sm:mt-20 [&_summary]:rounded-[calc(var(--radius)*1.5)] [&_summary]:py-6 [&_summary]:ps-14 [&_summary]:pe-2 [&_summary]:text-center [&_summary]:font-heading [&_summary]:text-[clamp(1.25rem,1rem+1.1vw,1.875rem)] [&_summary]:transition-colors sm:[&_summary]:py-8 sm:[&_summary]:ps-17 sm:[&_summary]:pe-3 [&:has([open])_details:not([open])>summary:not(:hover,:focus-visible)]:text-muted-foreground"
    >
        {#each items as item (item.question)}
            <Accordion.Item
                title={item.question}
                class="relative border-b-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-foreground/20 after:to-transparent last:after:hidden"
            >
                <p
                    class="mx-auto max-w-xl px-2 pb-5 text-center text-lg text-balance sm:-mt-2 sm:pb-7"
                >
                    {item.answer}
                </p>
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</section>
