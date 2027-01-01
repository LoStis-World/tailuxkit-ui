<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentColumnsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        issue?: string;
        date?: string;
        title?: string;
        lead?: string;
        text?: string;
        quote?: string;
        quoteBy?: string;
        image?: PictureSource;
        imageAlt?: string;
        caption?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        name = 'The Ebb Courier',
        issue = 'Issue 14',
        date = 'March 14, 2026',
        title = 'The night the harbor was empty',
        lead = 'On Tuesday the water left and did not come back for nine hours. Nobody had warned the boats.',
        text = 'The first to notice was the baker. At half past four the masts outside the window stood at an angle, and the ropes that usually creak were quiet.\n\nBy five there were six people on the quay with flashlights. Below them the boats lay on their sides in the mud, like toys somebody had forgotten to put away.\n\nA strong wind from the east had pushed the water out of the bay. The table knew nothing about it, because a table only knows the moon.\n\nThe gauge knew. It had been falling faster than it should since midnight, and it had written down every step. There was just nobody awake to read it.\n\nSo the harbor did what harbors do. Somebody brought coffee, somebody brought planks, and everyone waited for the sea.\n\nIt came back at a quarter past one, without hurry. By two the boats were floating, and by three the first of them asked whether the gauge could not simply call next time.\n\nIt can now. That is the short version of how our warnings began.',
        quote = 'A table only knows the moon.',
        quoteBy = 'Torvald Aas, harbor pilot',
        image,
        imageAlt = '',
        caption = 'The bay on an ordinary evening',
        media,
        class: className,
        ...restProps
    }: ContentColumnsProps = $props();

    const paragraphs = $derived(
        text.split(/\n\s*\n/).filter((part) => part.trim()),
    );
    const middle = $derived(Math.ceil(paragraphs.length / 2) - 1);
</script>

<article
    bind:this={ref}
    data-tlxk="content-columns"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if name || issue || date}
        <div
            class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm text-muted-foreground"
        >
            <p class="font-heading text-lg font-semibold text-foreground">
                {name}
            </p>
            <p>{[issue, date].filter(Boolean).join(', ')}</p>
        </div>
    {/if}

    <header
        class="grid items-end gap-x-10 gap-y-4 pt-6 pb-8 sm:pt-8 sm:pb-12 lg:grid-cols-[2fr_1fr]"
    >
        <Heading as="h2" class="mb-0 text-4xl sm:text-5xl lg:text-7xl">
            {title}
        </Heading>
        {#if lead}
            <p class="max-w-prose text-pretty">{lead}</p>
        {/if}
    </header>

    <div
        data-tlxk="content-columns-text"
        class="gap-10 border-t pt-8 leading-[1.7] hyphens-auto text-muted-foreground [column-rule:1px_solid_var(--border)] sm:columns-2 lg:columns-3"
    >
        <figure class="mb-6 break-inside-avoid">
            <div
                class="aspect-[4/5] overflow-clip rounded-[calc(var(--radius)*1.5)] bg-[oklch(0.88_0_0)] dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
            >
                {#if media}
                    {@render media()}
                {:else if image}
                    <Picture
                        src={image}
                        alt={imageAlt}
                        sizes="(min-width: 72rem) 22rem, (min-width: 40rem) 46vw, 100vw"
                    />
                {/if}
            </div>
            {#if caption}
                <figcaption class="mt-2 text-sm">{caption}</figcaption>
            {/if}
        </figure>
        {#each paragraphs as paragraph, p (p)}
            <p
                class="orphans-3 widows-3 first-of-type:text-foreground [&+p]:indent-6"
            >
                {paragraph}
            </p>
            {#if p === middle && quote}
                <figure
                    class="my-8 break-inside-avoid hyphens-none text-foreground"
                >
                    <blockquote
                        class="font-heading text-2xl/tight font-semibold tracking-tight text-balance"
                    >
                        {quote}
                    </blockquote>
                    {#if quoteBy}
                        <figcaption class="mt-3 text-sm text-muted-foreground">
                            {quoteBy}
                        </figcaption>
                    {/if}
                </figure>
            {/if}
        {/each}
    </div>
</article>
