<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentLetterProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        place?: string;
        greeting?: string;
        text?: string;
        closing?: string;
        name?: string;
        role?: string;
        postscript?: string;
        signature?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        place = 'Hvaler, March 14, 2026',
        greeting = 'Dear neighbor,',
        text = 'Three years ago we hung the first gauge on a wall behind the boathouse. It was held by two clamps and a lot of tape, and it told exactly one person when to go fishing.\n\nToday it tells rather more people, and some of them have written to ask what happens next. The honest answer is: not much. We will not add a feed, and nobody will ever get a message from us because they have been away.\n\nWhat we will do is put up more pipes. Seven this summer, all of them in places where the next gauge is more than an hour away. If you know a wall that would suit one, tell us.\n\nUntil then, mind the gangway. It is steep this week.',
        closing = 'See you on the quay,',
        name = 'Runa Solheim',
        role = 'Started Ebb in 2023',
        postscript = 'The tape is still there. We have become attached to it.',
        signature,
        class: className,
        ...restProps
    }: ContentLetterProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="content-letter"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        data-tlxk="content-letter-paper"
        class="bg-card px-6 py-12 leading-[1.7] text-card-foreground shadow-2xl ring-1 shadow-black/10 ring-foreground/5 sm:px-16 sm:py-20 dark:shadow-black/50"
    >
        {#if place}
            <p class="text-end text-sm text-muted-foreground">{place}</p>
        {/if}
        <Heading as="h2" class="mt-8 mb-6 text-2xl">{greeting}</Heading>
        <div class="grid gap-5 text-pretty">
            {#each text
                .split(/\n\s*\n/)
                .filter((part) => part.trim()) as paragraph, p (p)}
                <p>{paragraph}</p>
            {/each}
        </div>
        <p class="mt-8">{closing}</p>
        {#if signature}
            <div class="mt-4">{@render signature()}</div>
        {/if}
        <p class="mt-4 font-medium">
            {name}
            {#if role}
                <span class="block text-sm font-normal text-muted-foreground">
                    {role}
                </span>
            {/if}
        </p>
        {#if postscript}
            <p class="mt-8 text-muted-foreground">
                <abbr title="Postscript" class="no-underline">P.S.</abbr>
                {postscript}
            </p>
        {/if}
    </div>
</section>
