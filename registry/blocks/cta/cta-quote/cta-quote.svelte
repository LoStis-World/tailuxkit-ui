<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaQuoteProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        quote?: string;
        author?: string;
        detail?: string;
        initials?: string;
        photo?: string;
        title?: string;
        primary?: { label: string; href: string } | null;
        secondary?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        quote = 'I moved to Lisbon knowing two words. Four months of lessons on the tram later, I argued with my landlord in Portuguese, and won.',
        author = 'Hannah Becker',
        detail = 'Learning Portuguese, 112-day streak',
        initials = 'HB',
        photo,
        title = 'Your first lesson takes four minutes',
        primary = { label: 'Start for free', href: '#' },
        secondary = { label: 'See all 24 languages', href: '#' },
        class: className,
        ...restProps
    }: CtaQuoteProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-quote"
    {...restProps}
    class={cn(
        'mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28',
        className,
    )}
>
    <figure>
        <blockquote
            class="font-heading text-2xl font-medium tracking-tight text-balance sm:text-4xl"
        >
            <p>“{quote}”</p>
        </blockquote>
        <figcaption
            class="mt-8 flex items-center justify-center gap-3 text-start"
        >
            {#if photo}
                <img
                    src={photo}
                    alt=""
                    class="size-11 rounded-full object-cover"
                />
            {:else}
                <span
                    aria-hidden="true"
                    class="grid size-11 place-items-center rounded-full bg-foreground/10 text-xs font-semibold text-foreground/60"
                >
                    {initials}
                </span>
            {/if}
            <span>
                <span class="block font-medium">{author}</span>
                <span class="block text-sm text-muted-foreground">
                    {detail}
                </span>
            </span>
        </figcaption>
    </figure>
    <div class="mt-14 border-t pt-12">
        <Heading as="h2" class="mb-0 text-2xl font-semibold tracking-tight">
            {title}
        </Heading>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
            {#if primary}
                <a
                    href={primary.href}
                    class="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {primary.label}
                </a>
            {/if}
            {#if secondary}
                <a
                    href={secondary.href}
                    class="rounded-full border px-5 py-2.5 text-sm font-semibold outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {secondary.label}
                </a>
            {/if}
        </div>
    </div>
</section>
