<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqChatItem = { question: string; answer: string };

    export type FaqChatProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        agent?: string;
        initials?: string;
        items?: FaqChatItem[];
        contact?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Questions',
        title = 'Ask us anything',
        description = 'Tap a question and the answer appears below it, the same way our support team would write it.',
        agent = 'Lena from support',
        initials = 'LS',
        items = [
            {
                question: 'Can I bring my photos from my old cloud?',
                answer: 'Yes. Connect the old account once and we copy everything over, albums and dates included. It usually takes an evening.',
            },
            {
                question: 'What happens to photos I delete?',
                answer: 'They stay in Recently deleted for 30 days, so you can still bring them back.',
            },
            {
                question: 'Can my family share one plan?',
                answer: 'Up to six people can share a family plan. Everyone keeps a private library and you share only the albums you choose.',
            },
            {
                question: 'Do you look at my photos?',
                answer: 'No. Your photos are yours. We do not look at them, sell them or use them to train anything.',
            },
        ],
        contact = { label: 'Write to a person', href: '#' },
        class: className,
        ...restProps
    }: FaqChatProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-chat"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        class="flex flex-col gap-3 rounded-[calc(var(--radius)*2.5)] border bg-card p-4 sm:p-6"
    >
        {#each items as item, i (item.question)}
            <details
                data-tlxk="faq-chat-item"
                open={i === 0}
                class="group [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(200ms*var(--motion-tempo,1))] open:details-content:h-auto open:details-content:duration-[calc(300ms*var(--motion-tempo,1))] motion-reduce:details-content:transition-none"
            >
                <summary
                    class="ms-auto flex w-fit max-w-[85%] cursor-pointer list-none items-center gap-2 rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground outline-none transition-colors select-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                >
                    <span class="text-pretty">{item.question}</span>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        class="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </summary>
                <div class="flex max-w-[85%] items-end gap-2 pt-3">
                    <span
                        aria-hidden="true"
                        class="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-[0.625rem] leading-none font-semibold"
                    >
                        {initials}
                    </span>
                    <p
                        class="rounded-2xl rounded-bl-md bg-muted px-4 py-2.5 text-pretty"
                    >
                        <span class="sr-only">{agent}:</span>
                        {item.answer}
                    </p>
                </div>
            </details>
        {/each}

        {#if contact}
            <a
                href={contact.href}
                class="mt-3 flex items-center justify-between gap-3 rounded-full border bg-background py-1.5 ps-4 pe-1.5 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {contact.label}
                <span
                    aria-hidden="true"
                    class="grid size-8 place-items-center rounded-full bg-foreground text-background"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-4"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </span>
            </a>
        {/if}
    </div>
</section>
