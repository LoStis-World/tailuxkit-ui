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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div class="mb-14 max-w-3xl sm:mb-20">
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
    </div>

    <ul
        role="list"
        class="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each items as item (item.question)}
            <li>
                <details
                    data-tlxk="faq-cards-item"
                    class="group relative min-h-48 sm:min-h-72 rounded-[calc(var(--radius)*2)] bg-card ring-1 ring-foreground/10 transition-shadow [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(400ms*var(--motion-tempo,1))] details-content:ease-[cubic-bezier(0.16,1,0.3,1)] not-open:hover:ring-foreground/25 open:details-content:h-auto motion-reduce:details-content:transition-none"
                >
                    <summary
                        class="flex min-h-48 sm:min-h-72 cursor-pointer list-none flex-col justify-end rounded-[calc(var(--radius)*2)] p-6 pe-20 font-heading text-2xl/tight font-medium tracking-tight text-balance outline-none transition-[min-height] duration-[calc(400ms*var(--motion-tempo,1))] ease-[cubic-bezier(0.16,1,0.3,1)] group-open:min-h-0 sm:group-open:min-h-0 before:absolute before:top-6 before:right-6 before:size-9 before:rounded-full before:border before:border-foreground/15 before:transition-colors after:absolute after:top-6 after:right-6 after:size-9 after:bg-current after:transition-[rotate] after:duration-300 after:mask-[linear-gradient(#000,#000),linear-gradient(#000,#000)] after:mask-size-[0.875rem_1.5px,1.5px_0.875rem] after:mask-center after:mask-no-repeat group-open:before:border-primary group-open:before:bg-primary group-open:after:rotate-45 group-open:after:bg-primary-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:after:transition-none [&::-webkit-details-marker]:hidden"
                    >
                        {item.question}
                    </summary>
                    <p class="px-6 pb-6 text-pretty text-muted-foreground">
                        {item.answer}
                    </p>
                </details>
            </li>
        {/each}
        {#if contact}
            <li
                class="flex min-h-48 sm:min-h-72 flex-col items-start justify-between gap-6 rounded-[calc(var(--radius)*2)] bg-primary p-6 text-primary-foreground"
            >
                <div>
                    <p
                        class="font-heading text-3xl/tight font-medium tracking-tight text-balance"
                    >
                        {contact.title}
                    </p>
                    <p class="mt-3 text-pretty text-primary-foreground/85">
                        {contact.text}
                    </p>
                </div>
                <a
                    href={contact.href}
                    class="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 font-medium text-foreground outline-none transition-colors hover:bg-background/90 focus-visible:ring-[3px] focus-visible:ring-primary-foreground/60"
                >
                    {contact.label}
                    <span aria-hidden="true">→</span>
                </a>
            </li>
        {/if}
    </ul>
</section>
