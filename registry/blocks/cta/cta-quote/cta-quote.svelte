<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaQuoteProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        quote?: string;
        author?: string;
        detail?: string;
        initials?: string;
        photo?: PictureSource;
        title?: string;
        primary?: { label: string; href: string } | null;
        secondary?: { label: string; href: string } | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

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
        effect = 'none',
        class: className,
        ...restProps
    }: CtaQuoteProps = $props();

    const words = $derived(`“${quote.trim()}”`.split(/\s+/));
</script>

<section
    bind:this={ref}
    data-tlxk="cta-quote"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <figure>
        <blockquote
            class="view-track font-heading text-[clamp(2rem,1.1rem+3.8vw,4.75rem)]/[1.06] font-medium tracking-tight text-pretty"
        >
            <p>
                {#each words as word, i (i)}<span
                        style:--at={i / words.length}
                        class="view-steps [--ink-from:color-mix(in_oklab,currentColor_50%,transparent)] [--view-edge:cover] [--view-from:calc(0.22+var(--at)*0.26)] [--view-steps:view-ink] [--view-to:calc(0.32+var(--at)*0.26)]"
                    >
                        {word}{i < words.length - 1 ? ' ' : ''}
                    </span>{/each}
            </p>
        </blockquote>
        <figcaption class="mt-10 flex items-center gap-4 sm:mt-14">
            {#if photo}
                <Picture
                    sizes="3.5rem"
                    src={photo}
                    alt=""
                    class="size-14 rounded-full object-cover"
                />
            {:else}
                <span
                    aria-hidden="true"
                    class="grid size-14 place-items-center rounded-full bg-foreground/10 text-sm font-semibold text-foreground/70"
                >
                    {initials}
                </span>
            {/if}
            <span>
                <span class="block font-medium">{author}</span>
                <span class="block text-muted-foreground">{detail}</span>
            </span>
        </figcaption>
    </figure>
    <div
        class="mt-14 flex flex-col gap-8 border-t pt-8 sm:mt-20 sm:pt-10 lg:flex-row lg:items-center lg:justify-between"
    >
        <Heading as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        <div class="flex shrink-0 flex-wrap gap-3">
            {#if primary}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
            {/if}
            {#if secondary}
                <Button size="lg" href={secondary.href} variant="outline">
                    {secondary.label}
                </Button>
            {/if}
        </div>
    </div>
</section>
