<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqItem = { question: string; answer: string };

    export type FaqLink = { label: string; href: string };

    export type FaqSplitProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        contact?: FaqLink | null;
        items?: FaqItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as Accordion from '@/components/accordion';

    const defaultItems: FaqItem[] = [
        {
            question: 'How long does the move take?',
            answer: 'Most libraries are copied overnight. You can keep using the old cloud until the last photo has arrived.',
        },
        {
            question: 'Do my albums come along?',
            answer: 'Yes, with their names, order and covers. Photos that sit in several albums are copied once.',
        },
        {
            question: 'What happens to edited photos?',
            answer: 'You get the edited version and the original. Both stay together in your library.',
        },
        {
            question: 'Can I go back?',
            answer: 'Any time. We never delete anything in your old cloud, and you can download everything from ours.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Support',
        title = 'Before you move your photos',
        description = 'What people ask before they leave their old cloud.',
        contact = { label: 'Talk to a person', href: '#' },
        items = defaultItems,
        class: className,
        ...restProps
    }: FaqSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-32 lg:grid-cols-[1fr_1.35fr] lg:gap-20',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if contact}
            <a
                href={contact.href}
                class="group mt-10 inline-flex items-center gap-4 rounded-full font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                <span
                    aria-hidden="true"
                    class="grid size-12 place-items-center rounded-full bg-foreground text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.75"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-5"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </span>
                <span class="pe-4">{contact.label}</span>
            </a>
        {/if}
    </div>

    <Accordion.Root
        variant="separated"
        defaultOpen={0}
        duration={400}
        indicator="plus"
        class="[&_summary]:rounded-[calc(var(--radius)*2)] [&_summary]:px-5 [&_summary]:py-5 [&_summary]:font-heading [&_summary]:text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] sm:[&_summary]:px-7 sm:[&_summary]:py-6"
    >
        {#each items as item (item.question)}
            <Accordion.Item
                title={item.question}
                class="rounded-[calc(var(--radius)*2)] border-transparent bg-transparent px-0 transition-[background-color,border-color,box-shadow] duration-300 open:border-border open:bg-card open:shadow-lg open:shadow-foreground/5 not-open:hover:bg-foreground/4"
            >
                <p class="max-w-prose px-5 pb-3 text-lg sm:px-7">
                    {item.answer}
                </p>
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</section>
