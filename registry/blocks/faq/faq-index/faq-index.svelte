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
    style:timeline-scope={items.map((_, i) => `--${uid}-${i}`).join(', ')}
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div class="max-w-3xl">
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

    <div class="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-[17rem_1fr] lg:gap-24">
        <nav aria-label={indexLabel} class="lg:sticky lg:top-24 lg:self-start">
            <ol class="flex flex-col border-s border-foreground/15">
                {#each items as item, i (item.question)}
                    <li>
                        <a
                            href="#{uid}-{i}"
                            style:--reading="--{uid}-{i}"
                            class="relative block rounded-e-md py-2.5 ps-5 text-sm text-pretty text-muted-foreground outline-none transition-colors before:absolute before:inset-y-0 before:-left-0.5 before:w-[3px] before:rounded-full before:bg-primary before:opacity-0 supports-[timeline-scope:none]:before:[animation:view-pass-quick_1ms_linear_both] supports-[timeline-scope:none]:before:[animation-timeline:var(--reading)] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 max-lg:before:hidden"
                        >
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
                    style:view-timeline-name="--{uid}-{i}"
                    class="scroll-mt-12 py-8 [view-timeline-inset:45%] first:scroll-mt-24 first:pt-0 last:pb-0 sm:py-12 target:[&_h3]:text-primary"
                >
                    <Heading as="h3" class="mb-0 font-medium text-balance">
                        {item.question}
                    </Heading>
                    <p
                        class="mt-5 max-w-prose text-pretty text-muted-foreground"
                    >
                        {item.answer}
                    </p>
                </article>
            {/each}
        </div>
    </div>
</section>
