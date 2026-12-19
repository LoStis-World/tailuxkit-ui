<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroSplitCard = {
        title: string;
        text?: string;
        link?: HeroLink;
    };

    export type HeroSplitProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        reverse?: boolean;
        card?: HeroSplitCard | null;
        shape?: 'none' | 'blob' | 'arch';
        actions?: Snippet;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'For small studios',
        title = 'Every booking in one calendar',
        description = 'YourProject collects requests from your website, email and phone, shows them next to your free slots and confirms the ones you accept.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'See how it works', href: '#' },
        reverse = false,
        card,
        shape = 'none',
        actions,
        media,
        class: className,
        ...restProps
    }: HeroSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-16',
        className,
    )}
>
    <div class={cn('flex flex-col items-start', reverse && 'lg:order-last')}>
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}

        <Heading
            as="h1"
            display
            class="mb-0 text-[clamp(2.5rem,1.75rem+3vw,4.25rem)]/[1.02]"
        >
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap gap-3">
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

    <div class="relative">
        <div
            data-shape={shape}
            class="group/shape data-[shape=arch]:aspect-4/5 data-[shape=arch]:overflow-clip data-[shape=arch]:rounded-t-full data-[shape=arch]:*:size-full data-[shape=arch]:*:object-cover data-[shape=blob]:aspect-square data-[shape=blob]:overflow-clip data-[shape=blob]:rounded-[58%_42%_52%_48%/46%_56%_44%_54%] data-[shape=blob]:*:size-full data-[shape=blob]:*:object-cover"
        >
            {#if media}
                {@render media()}
            {:else}
                <div
                    aria-hidden="true"
                    class="grid aspect-4/3 grid-cols-7 gap-px overflow-clip rounded-2xl border bg-border shadow-sm group-data-[shape=arch]/shape:aspect-auto group-data-[shape=arch]/shape:rounded-none group-data-[shape=arch]/shape:border-0 group-data-[shape=blob]/shape:aspect-auto group-data-[shape=blob]/shape:rounded-none group-data-[shape=blob]/shape:border-0"
                >
                    {#each { length: 35 }, i (i)}
                        <div
                            class={cn(
                                'bg-card p-1.5',
                                [9, 17, 18, 24, 31].includes(i) &&
                                    'bg-primary/10',
                            )}
                        >
                            {#if [9, 17, 18, 24, 31].includes(i)}
                                <div
                                    class="h-1.5 w-3/4 rounded-full bg-primary/50"
                                ></div>
                            {/if}
                        </div>
                    {/each}
                </div>
            {/if}
        </div>

        {#if card?.title}
            <div
                class="absolute -bottom-8 left-3 w-[min(17rem,80%)] -rotate-3 rounded-xl border bg-card p-4 text-card-foreground shadow-lg motion-safe:transition-transform motion-safe:duration-300 has-focus-visible:rotate-0 hover:rotate-0 sm:-left-6"
            >
                <p class="flex items-center gap-2 font-semibold">
                    <span
                        aria-hidden="true"
                        class="size-2 shrink-0 rounded-full bg-primary"
                    ></span>
                    {card.title}
                </p>
                {#if card.text}
                    <p class="mt-1 text-sm text-pretty text-muted-foreground">
                        {card.text}
                    </p>
                {/if}
                {#if card.link}
                    <a
                        href={card.link.href}
                        class="mt-3 inline-block rounded-sm text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {card.link.label}
                    </a>
                {/if}
            </div>
        {/if}
    </div>
</section>
