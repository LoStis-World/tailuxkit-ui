<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorScratchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        prize?: string;
        primary?: ErrorLink;
        fallback?: ErrorLink | null;
        hint?: string;
        prizeContent?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { ScratchCard } from '@/components/scratch-card';

    let {
        ref = $bindable(null),
        status = 404,
        title = 'You found a page that is not here',
        description = 'No luck with this link. Scratch the card below, there is a way home under it.',
        prize = 'You win a fresh start.',
        primary = { label: 'Back to home', href: '/' },
        fallback = { label: 'Skip the game and go home', href: '/' },
        hint = 'Scratch here',
        prizeContent,
        class: className,
        ...restProps
    }: ErrorScratchProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-scratch"
    {...restProps}
    class={cn(
        'mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28',
        className,
    )}
>
    {#if status}
        <p
            class="rounded-full border bg-muted px-3 py-1 text-sm font-medium text-muted-foreground tabular-nums"
        >
            {status}
        </p>
    {/if}

    <Heading
        as="h1"
        display
        class="mt-6 mb-0 text-[clamp(2rem,1.6rem+2vw,3.25rem)]/[1.05] text-balance"
    >
        {title}
    </Heading>

    {#if description}
        <p class="mt-5 max-w-lg text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <ScratchCard {hint} class="mt-10">
        <div
            class="flex aspect-[3/2] flex-col items-center justify-center gap-5 p-6"
        >
            {#if prizeContent}
                {@render prizeContent()}
            {:else}
                <p class="font-heading text-2xl font-semibold text-balance">
                    {prize}
                </p>
                <Button href={primary.href} size="lg">{primary.label}</Button>
            {/if}
        </div>
    </ScratchCard>

    {#if fallback}
        <a
            href={fallback.href}
            class="mt-4 rounded-sm text-sm font-medium underline underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {fallback.label}
        </a>
    {/if}
</section>
