<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentArticleSection = {
        title: string;
        text: string;
        note?: string;
        quote?: string;
    };

    export type ContentArticleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        lead?: string;
        author?: string;
        date?: string;
        readingTime?: string;
        image?: PictureSource;
        imageAlt?: string;
        caption?: string;
        opening?: string;
        sections?: ContentArticleSection[];
        contentsLabel?: string;
        children?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';
    import { Sidenote, Sidenotes } from '@/components/sidenote';
    import { TableOfContents } from '@/components/table-of-contents';

    let {
        ref = $bindable(null),
        eyebrow = 'Field notes',
        title = 'Reading the water before the app does',
        lead = 'A tide table tells you when. The harbor tells you whether to believe it.',
        author = 'Runa Solheim',
        date = 'March 14, 2026',
        readingTime = '4 min read',
        image,
        imageAlt = '',
        caption,
        opening = 'Every morning at six, before the ferry leaves, someone walks down to the old quay and looks at a wooden board. It has been nailed there since before the harbor had electricity. The numbers on it are painted by hand, and they are still right more often than you would think.\n\nWe built Ebb because most of us do not live next to a board like that. But the board taught us what an app has to get right.',
        sections = [
            {
                title: 'The table is only half of it',
                text: 'The moon pulls on a schedule, so the height of the water can be worked out years ahead. That part is arithmetic, and it is printed in every almanac.\n\nThe wind does not read almanacs. Two days of it from the south push water into the fjord and hold it there, and the lowest tide of the month turns into an ordinary one.',
                note: 'Low pressure lifts the sea as well: about one centimeter for every hectopascal.',
            },
            {
                title: 'What the locals look at',
                text: 'Ask three people on the quay and you get three answers. One watches the seaweed on the posts. One listens for the chain of the third boat. One just looks at how steep the gangway is.',
                quote: 'If I can walk down without holding on, I am not going out.',
            },
            {
                title: 'So we measure twice',
                text: 'Ebb starts with the table and corrects it with the gauge in your harbor. When the two disagree by more than a hand, we say so instead of picking one.\n\nIt is a small line of text under a large number. It is also the reason the ferry crew uses it.',
                note: 'A hand is 10 centimeters. Nobody on the quay has ever used another unit.',
            },
        ],
        contentsLabel = 'In this article',
        children,
        class: className,
        ...restProps
    }: ContentArticleProps = $props();

    const uid = $props.id();

    const paragraphs = (text: string) =>
        text.split(/\n\s*\n/).filter((part) => part.trim());
</script>

<article
    bind:this={ref}
    data-tlxk="content-article"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <header class="max-w-3xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" display class="mb-0">{title}</Heading>
        {#if lead}
            <p class="mt-6 text-lg text-pretty text-muted-foreground">{lead}</p>
        {/if}
        {#if author || date || readingTime}
            <ul
                role="list"
                class="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground"
            >
                {#if author}
                    <li class="font-medium text-foreground">{author}</li>
                {/if}
                {#if date}
                    <li>{date}</li>
                {/if}
                {#if readingTime}
                    <li>{readingTime}</li>
                {/if}
            </ul>
        {/if}
    </header>

    {#if image}
        <figure class="mt-12 sm:mt-16">
            <Picture
                src={image}
                alt={imageAlt}
                sizes="(min-width: 72rem) 69rem, 100vw"
                class="aspect-[16/9] w-full rounded-[calc(var(--radius)*2)] object-cover"
            />
            {#if caption}
                <figcaption class="mt-3 text-sm text-muted-foreground">
                    {caption}
                </figcaption>
            {/if}
        </figure>
    {/if}

    <div
        class="mt-12 grid gap-10 border-t pt-10 sm:mt-16 sm:pt-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16"
    >
        {#if !children && sections.length > 1}
            <TableOfContents
                title={contentsLabel}
                items={sections.map((section, i) => ({
                    id: `${uid}-${i}`,
                    text: section.title,
                }))}
                class="self-start lg:sticky lg:top-24"
            />
        {/if}
        <Sidenotes
            class="lg:col-start-2 [&>div]:max-w-[calc(38rem+var(--sidenote-width)+var(--sidenote-gap))]"
        >
            {#if children}
                <div class="rich-text rich-text-drop-cap">
                    {@render children()}
                </div>
            {:else}
                {#if opening}
                    <div class="rich-text rich-text-drop-cap">
                        {#each paragraphs(opening) as paragraph, p (p)}
                            <p>{paragraph}</p>
                        {/each}
                    </div>
                {/if}
                {#each sections as section, i (i)}
                    <section
                        data-tlxk="content-article-section"
                        class="mt-12 last:*:last:after:ms-2 last:*:last:after:inline-block last:*:last:after:size-2 last:*:last:after:bg-primary"
                    >
                        <Heading as="h3" id="{uid}-{i}">
                            {section.title}
                        </Heading>
                        {#if section.quote}
                            <blockquote
                                class="my-8 border-s-2 border-primary ps-6 font-heading text-2xl/snug font-medium tracking-tight text-balance"
                            >
                                <p>{section.quote}</p>
                            </blockquote>
                        {/if}
                        {#each paragraphs(section.text) as paragraph, p (p)}
                            <p
                                class="mt-5 leading-[1.7] text-pretty first-of-type:mt-0"
                            >
                                {paragraph}{#if section.note && p === 0}<Sidenote>
                                        {section.note}
                                    </Sidenote>{/if}
                            </p>
                        {/each}
                    </section>
                {/each}
            {/if}
        </Sidenotes>
    </div>
</article>
