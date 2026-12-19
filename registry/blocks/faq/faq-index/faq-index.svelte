<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqIndexItem = { question: string; answer: string };

    export type FaqIndexProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        indexLabel?: string;
        items?: FaqIndexItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'FAQ',
        title = 'Everything about your library',
        description = 'Jump to a question on the left, or read them all in order.',
        indexLabel = 'Questions on this page',
        items = [
            {
                question: 'How much space do I get?',
                answer: 'Every plan starts with 200 GB. Larger plans go up to 2 TB, and you can switch at any time without losing anything.',
            },
            {
                question: 'Can I upload from more than one phone?',
                answer: 'Yes. Sign in on each phone and turn on backup. Photos from all of them end up in the same library, sorted by the day they were taken.',
            },
            {
                question: 'What happens if I cancel?',
                answer: 'You keep read-only access for a year and can download every photo in their original quality during that time.',
            },
            {
                question: 'Can I find photos by what is in them?',
                answer: 'Search for a place, a date or an album name. Face and object search run on your device, so nothing leaves it for that.',
            },
            {
                question: 'Is there a limit on video length?',
                answer: 'No. Long videos simply take more space and upload in parts, so a dropped connection does not start them over.',
            },
        ],
        class: className,
        ...restProps
    }: FaqIndexProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-index"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-14 max-w-2xl">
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

    <div class="grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <nav aria-label={indexLabel} class="lg:sticky lg:top-24 lg:self-start">
            <ol class="flex flex-col border-s">
                {#each items as item, i (item.question)}
                    <li>
                        <a
                            href="#{uid}-{i}"
                            class="-ms-px flex gap-3 border-s border-transparent py-2 ps-4 text-sm text-muted-foreground outline-none transition-colors hover:border-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <span class="tabular-nums" aria-hidden="true">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            {item.question}
                        </a>
                    </li>
                {/each}
            </ol>
        </nav>

        <div class="flex flex-col">
            {#each items as item, i (item.question)}
                <article
                    id="{uid}-{i}"
                    data-tlxk="faq-index-answer"
                    class="scroll-mt-24 border-t py-8 first:border-t-0 first:pt-0 target:[&_h3]:text-primary"
                >
                    <Heading
                        as="h3"
                        class="mb-0 text-xl font-semibold tracking-tight sm:text-2xl"
                    >
                        {item.question}
                    </Heading>
                    <p
                        class="mt-3 max-w-prose text-pretty text-muted-foreground"
                    >
                        {item.answer}
                    </p>
                </article>
            {/each}
        </div>
    </div>
</section>
