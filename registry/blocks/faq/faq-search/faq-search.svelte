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
        placeholder = 'Try “album” or “backup”',
        countLabel = '{count} of {total} questions',
        emptyLabel = 'Nothing found. Try a shorter word, or write to us.',
        link = { label: 'Ask a person', href: '#' },
        items = [
            {
                question: 'How do I find a photo from years ago?',
                answer: 'Type the place, the month or the name of an album. Search looks through all of them at once.',
            },
            {
                question: 'Can I share an album without an account?',
                answer: 'Yes. Send the link and people can look, download and add their own photos.',
            },
            {
                question: 'How long do deleted photos stay?',
                answer: 'They wait in the bin for 30 days. Until then you can bring them back with one tap.',
            },
            {
                question: 'Do you make my photos smaller?',
                answer: 'No. Every photo is stored in the size you took it.',
            },
            {
                question: 'Does the backup run on mobile data?',
                answer: 'Only if you allow it. By default it waits for Wi-Fi.',
            },
            {
                question: 'Can I order prints from an album?',
                answer: 'Yes. Pick the photos, choose a size and we send them to your door.',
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

    function split(text: string): { text: string; hit: boolean }[] {
        if (!words.length) {
            return [{ text, hit: false }];
        }

        const pattern = words
            .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .join('|');

        return text
            .split(new RegExp(`(${pattern})`, 'gi'))
            .map((part, i) => ({ text: part, hit: i % 2 === 1 }));
    }
</script>

{#snippet marked(text: string)}
    {#each split(text) as part, i (i)}{#if part.hit}<mark
                class="rounded-[0.2em] bg-primary/15 text-foreground"
            >
                {part.text}
            </mark>{:else}{part.text}{/if}{/each}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="faq-search"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <Heading display as="h2" class="mb-10 text-center text-balance sm:mb-14">
        {title}
    </Heading>
    <search class="relative block [@media(scripting:none)]:hidden">
        <label for="{uid}-query" class="sr-only">{label}</label>
        <input
            type="search"
            id="{uid}-query"
            bind:value={query}
            {placeholder}
            autocomplete="off"
            class="peer h-18 w-full rounded-full border border-input bg-card ps-16 pe-7 text-lg shadow-lg shadow-foreground/5 sm:h-20 sm:ps-18 sm:text-xl outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            aria-hidden="true"
            class="pointer-events-none absolute top-1/2 left-6 size-6 -translate-y-1/2 text-muted-foreground peer-focus-visible:text-foreground"
        >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
        </svg>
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
    <Accordion.Root
        type="multiple"
        indicator="plus"
        class="[&_summary]:py-5 [&_summary]:font-heading [&_summary]:text-lg sm:[&_summary]:text-xl"
    >
        {#each found as item (item.question)}
            <Accordion.Item>
                {#snippet heading()}
                    {@render marked(item.question)}
                {/snippet}
                <p class="max-w-prose pb-2 text-lg">
                    {@render marked(item.answer)}
                </p>
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</section>
