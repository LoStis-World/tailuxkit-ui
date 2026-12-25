<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqSearchItem = { question: string; answer: string };

    export type FaqSearchProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        query?: string;
        label?: string;
        placeholder?: string;
        countLabel?: string;
        emptyLabel?: string;
        link?: { label: string; href: string } | null;
        items?: FaqSearchItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Accordion from '@/components/accordion';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        title = 'What would you like to know?',
        query = $bindable(''),
        label = 'Search the questions',
        placeholder = 'Try “return” or “size”',
        countLabel = '{count} of {total} questions',
        emptyLabel = 'Nothing found. Try a shorter word, or write to us.',
        link = { label: 'Ask a person', href: '#' },
        items = [
            {
                question: 'How do I find my size?',
                answer: 'Measure your foot from heel to toe and add one centimetre. Between two sizes, take the larger one.',
            },
            {
                question: 'Can I return boots I have worn outside?',
                answer: 'Yes, within 30 days. We clean them and sell them as second hand.',
            },
            {
                question: 'How long does delivery take?',
                answer: 'Two to four working days. You get a tracking link when the parcel leaves us.',
            },
            {
                question: 'Do you repair old pairs?',
                answer: 'We put on new soles for as long as the upper leather holds. Send a photo first.',
            },
            {
                question: 'What do I use to clean the leather?',
                answer: 'A damp cloth, then wax. Keep them away from the radiator while they dry.',
            },
            {
                question: 'Is there a shop where I can try them on?',
                answer: 'Yes, next to the workshop. It is open on Fridays and Saturdays.',
            },
        ],
        class: className,
        ...restProps
    }: FaqSearchProps = $props();

    const words = $derived(query.toLowerCase().split(/\s+/).filter(Boolean));
    const found = $derived(
        items.filter((item) => {
            const text = `${item.question} ${item.answer}`.toLowerCase();

            return words.every((word) => text.includes(word));
        }),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="faq-search"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Heading as="h2" class="mb-8 text-center text-balance sm:text-5xl">
        {title}
    </Heading>
    <search class="[@media(scripting:none)]:hidden">
        <label for="{uid}-query" class="sr-only">{label}</label>
        <input
            type="search"
            id="{uid}-query"
            bind:value={query}
            {placeholder}
            autocomplete="off"
            class="h-16 w-full rounded-full border border-input bg-card px-7 text-lg outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
    </search>
    <div class="mt-6 mb-4 flex flex-wrap justify-between gap-x-6 gap-y-2 px-1">
        <p
            role="status"
            class="text-sm text-pretty text-muted-foreground tabular-nums"
        >
            {found.length
                ? countLabel
                      .replace('{count}', String(found.length))
                      .replace('{total}', String(items.length))
                : emptyLabel}
        </p>
        {#if link}
            <a
                href={link.href}
                class="rounded-sm text-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
            </a>
        {/if}
    </div>
    <Accordion.Root type="multiple">
        {#each found as item (item.question)}
            <Accordion.Item title={item.question}>{item.answer}</Accordion.Item>
        {/each}
    </Accordion.Root>
</section>
