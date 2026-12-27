<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqCardsItem = { question: string; answer: string };

    export type FaqCardsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FaqCardsItem[];
        contact?: {
            title: string;
            text: string;
            label: string;
            href: string;
        } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'FAQ',
        title = 'Short answers to common questions',
        description = 'Open a card to read the answer.',
        items = [
            {
                question: 'Can I print straight from the app?',
                answer: 'Order prints, photo books and calendars from any album. They arrive in about five working days.',
            },
            {
                question: 'Does it keep my live photos?',
                answer: 'Yes, live photos and their short clips are kept together and play on every device.',
            },
            {
                question: 'Can I hide photos from the timeline?',
                answer: 'Move them to a locked album. It needs your fingerprint or code and stays out of search.',
            },
            {
                question: 'What about RAW files?',
                answer: 'RAW files upload as they are. You see a preview everywhere and can download the original.',
            },
            {
                question: 'Can I get my photos out again?',
                answer: 'Download any album or your whole library as a zip file, with dates and places kept in each file.',
            },
        ],
        contact = {
            title: 'Still unsure?',
            text: 'A person on our team answers within a day.',
            label: 'Ask a question',
            href: '#',
        },
        class: className,
        ...restProps
    }: FaqCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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

    <ul
        role="list"
        class="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each items as item, i (item.question)}
            <li>
                <details
                    data-tlxk="faq-cards-item"
                    class="group rounded-[calc(var(--radius)*2)] border bg-card transition-colors open:bg-muted/40 [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,margin,content-visibility] details-content:transition-discrete details-content:duration-[calc(200ms*var(--motion-tempo,1))] open:details-content:h-auto open:details-content:-mt-2 open:details-content:duration-[calc(300ms*var(--motion-tempo,1))] motion-reduce:details-content:transition-none"
                >
                    <summary
                        class="flex min-h-36 cursor-pointer list-none flex-col justify-between gap-6 rounded-[calc(var(--radius)*2)] p-5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                    >
                        <span
                            class="flex items-center justify-between tabular-nums text-xs text-muted-foreground"
                        >
                            <span aria-hidden="true">
                                Q.{String(i + 1).padStart(2, '0')}
                            </span>
                            <span
                                aria-hidden="true"
                                class="relative grid size-7 place-items-center rounded-full border before:absolute before:h-px before:w-3 before:bg-current after:absolute after:h-3 after:w-px after:bg-current group-open:after:scale-y-0 motion-safe:after:transition-transform"
                            ></span>
                        </span>
                        <span class="text-lg font-medium text-pretty">
                            {item.question}
                        </span>
                    </summary>
                    <p class="px-5 pb-5 text-pretty text-muted-foreground">
                        {item.answer}
                    </p>
                </details>
            </li>
        {/each}
        {#if contact}
            <li
                class="flex min-h-36 flex-col justify-between gap-6 rounded-[calc(var(--radius)*2)] bg-primary p-5 text-primary-foreground"
            >
                <div>
                    <p class="text-lg font-medium">{contact.title}</p>
                    <p class="mt-1 text-sm text-primary-foreground/80">
                        {contact.text}
                    </p>
                </div>
                <a
                    href={contact.href}
                    class="inline-flex items-center gap-1.5 self-start rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-primary-foreground/60"
                >
                    {contact.label}
                    <span aria-hidden="true">→</span>
                </a>
            </li>
        {/if}
    </ul>
</section>
