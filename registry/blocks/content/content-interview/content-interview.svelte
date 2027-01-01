<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentInterviewExchange = {
        question: string;
        answer: string;
        highlight?: string;
    };

    export type ContentInterviewProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        lead?: string;
        person?: string;
        role?: string;
        exchanges?: ContentInterviewExchange[];
        image?: PictureSource;
        imageAlt?: string;
        link?: { label: string; href: string } | null;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'You cannot argue with water',
        lead = 'Torvald Aas brought ships into the harbor for forty years. Now he checks our gauges, mostly to prove them wrong.',
        person = 'Torvald Aas',
        role = 'Harbor pilot, retired',
        exchanges = [
            {
                question: 'How often is the app wrong?',
                answer: 'Less often than I hoped. Last winter I caught it twice, both times after a storm. I called, and they moved the pipe two meters to the left.\n\nNow I have to look for something else to complain about.',
            },
            {
                question: 'What do you see that a sensor does not?',
                answer: 'The birds. When the gulls walk instead of float, you have about an hour. Nobody has built a sensor for that.',
                highlight:
                    'When the gulls walk instead of float, you have about an hour.',
            },
            {
                question: 'Do you still use paper?',
                answer: 'I keep the table in the kitchen. It is from 1987 and it has coffee on it. The moon has not changed since then, so why should I buy a new one?',
            },
            {
                question: 'What should a beginner know?',
                answer: 'Go out when it is rising. If you run aground then, the sea will lift you off again. If it is falling, bring a book.',
            },
        ],
        image,
        imageAlt = '',
        link = { label: 'Listen to the whole talk', href: '#' },
        media,
        class: className,
        ...restProps
    }: ContentInterviewProps = $props();
</script>

{#snippet marked(paragraph: string, highlight?: string)}
    {const at = $derived(highlight ? paragraph.indexOf(highlight) : -1)}
    {#if highlight && at >= 0}
        {paragraph.slice(0, at)}<strong
            class="my-3 block font-heading text-2xl/tight font-semibold tracking-tight text-balance text-foreground"
        >
            {highlight}
        </strong>{paragraph.slice(at + highlight.length)}
    {:else}
        {paragraph}
    {/if}
{/snippet}

<article
    bind:this={ref}
    data-tlxk="content-interview"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <header
        class="grid items-end gap-x-16 gap-y-8 sm:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]"
    >
        <div
            class="aspect-[4/5] min-h-0 max-sm:max-w-56 overflow-clip rounded-[calc(var(--radius)*2)] bg-[oklch(0.88_0_0)] dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    alt={imageAlt}
                    sizes="(min-width: 64rem) 20rem, 14rem"
                />
            {/if}
        </div>
        <div>
            <Heading as="h2" class="mb-0 text-4xl lg:text-6xl">{title}</Heading>
            {#if lead}
                <p class="mt-5 max-w-prose text-pretty text-muted-foreground">
                    {lead}
                </p>
            {/if}
            <p class="mt-6">
                <span class="font-medium">{person}</span>
                {#if role}
                    <span class="block text-sm text-muted-foreground">
                        {role}
                    </span>
                {/if}
            </p>
        </div>
    </header>

    <div class="mt-14 sm:mt-20">
        {#each exchanges as { question, answer, highlight }, e (e)}
            <section
                data-tlxk="content-interview-exchange"
                class="grid gap-x-16 gap-y-3 border-t py-8 sm:py-10 lg:grid-cols-[20rem_minmax(0,1fr)]"
            >
                <Heading
                    as="h3"
                    class="mb-0 text-xl lg:sticky lg:top-24 lg:self-start"
                >
                    {question}
                </Heading>
                <div
                    class="grid max-w-prose gap-4 leading-[1.7] text-pretty text-muted-foreground"
                >
                    {#each answer
                        .split(/\n\s*\n/)
                        .filter((part) => part.trim()) as paragraph, p (p)}
                        <p>{@render marked(paragraph, highlight)}</p>
                    {/each}
                </div>
            </section>
        {/each}
    </div>

    {#if link}
        <Button href={link.href} variant="outline" class="lg:ms-[24rem]">
            {link.label}
        </Button>
    {/if}
</article>
