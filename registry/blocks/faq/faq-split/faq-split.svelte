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
            question: 'How do deposits work?',
            answer: 'You set a share of the price per service. Clients pay it when they book, and the rest is due at the appointment.',
        },
        {
            question: 'Can clients reschedule on their own?',
            answer: 'Yes, up to a cut-off you choose, for example 24 hours before. After that they need to contact you.',
        },
        {
            question: 'Does it work for more than one location?',
            answer: 'Yes. Each location gets its own calendar, staff and opening hours, and clients pick the location when they book.',
        },
        {
            question: 'What does a text reminder cost?',
            answer: 'Reminders are included up to the limit of your plan. Above that, each message costs a few cents, shown before you send.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Support',
        title = 'Before you switch',
        description = 'The questions studios ask on their first call with us.',
        contact = { label: 'Book a call with us', href: '#' },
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
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if contact}
            <a
                href={contact.href}
                class="mt-6 inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
            >
                {contact.label}
                <span aria-hidden="true">→</span>
            </a>
        {/if}
    </div>

    <Accordion.Root type="multiple" variant="separated">
        {#each items as item (item.question)}
            <Accordion.Item title={item.question}>
                {item.answer}
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</section>
