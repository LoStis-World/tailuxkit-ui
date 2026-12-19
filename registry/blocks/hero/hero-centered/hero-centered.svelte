<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroCenteredProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        media?: Snippet;
        intro?:
            'none' | 'circle' | 'expand' | 'wipe' | 'wipe-up' | 'tilt' | 'drop';
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'New: offline mode',
        title = 'Notes that find themselves',
        description = 'YourProject sorts, links and searches every note you take, so you find the right page without digging through folders.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'Book a demo', href: '#' },
        actions,
        media,
        intro = 'none',
        class: className,
        ...restProps
    }: HeroCenteredProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-centered"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto flex max-w-3xl flex-col items-center text-center">
        {#if eyebrow}
            <p
                class="mb-6 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
                {eyebrow}
            </p>
        {/if}

        <Heading as="h1" display class="mb-0">{title}</Heading>

        {#if description}
            <p class="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    {#if media}
        <div
            data-intro={intro}
            class="mt-16 data-[intro=circle]:intro-circle data-[intro=drop]:intro-drop data-[intro=expand]:intro-expand data-[intro=tilt]:intro-tilt data-[intro=wipe]:intro-wipe data-[intro=wipe-up]:intro-wipe-up"
        >
            {@render media()}
        </div>
    {/if}
</section>
