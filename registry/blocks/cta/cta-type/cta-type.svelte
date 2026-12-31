<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaTypeLink = { label: string; href: string };

    export type CtaTypeProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        badge?: string;
        avatars?: string[];
        title?: string;
        lead?: string;
        words?: string[];
        description?: string;
        primary?: CtaTypeLink;
        secondary?: CtaTypeLink | null;
        actions?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        badge = 'Learners in 40 countries',
        avatars = ['AM', 'JK', 'SR'],
        title = 'Got a trip coming up?',
        lead = "Let's",
        words = ['plan it.', 'learn it.', 'speak it.'],
        description = 'Take the free level test. No card needed, and your first ten lessons are on us.',
        primary = { label: 'Take the level test', href: '#' },
        secondary = { label: 'Talk to a tutor', href: '#' },
        actions,
        effect = 'none',
        class: className,
        ...restProps
    }: CtaTypeProps = $props();

    const longestWord = $derived(
        Math.max(
            ...[title, lead]
                .join(' ')
                .split(/\s+/)
                .concat(words)
                .map((word) => word.length),
        ),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="cta-type"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="@container flex flex-col items-center rounded-[calc(var(--radius)*3)] bg-foreground px-6 py-20 text-center text-background sm:px-12 sm:py-28"
    >
        {#if badge}
            <p
                class="mb-8 inline-flex items-center gap-2 rounded-full bg-background/10 py-1 ps-1 pe-3 text-xs font-medium"
            >
                {#if avatars.length}
                    <span aria-hidden="true" class="flex -space-x-1">
                        {#each avatars as avatar (avatar)}
                            <span
                                class="grid size-7 place-items-center rounded-full bg-background text-[0.625rem] leading-none font-semibold text-foreground ring-2 ring-foreground"
                            >
                                {avatar}
                            </span>
                        {/each}
                    </span>
                {/if}
                {badge}
            </p>
        {/if}

        <Heading
            as="h2"
            style="--chars: {longestWord}"
            class="mb-0 text-[length:min(clamp(2.25rem,1.2rem+5.2vw,6rem),calc(100cqi/(var(--chars)*0.94)))]/[1.05] font-semibold tracking-tight text-background uppercase"
        >
            <span class="block">{title}</span>
            {lead}
            <span class="sr-only">{words.at(-1)}</span>
            <span aria-hidden="true" class="inline-grid justify-items-start">
                {#each words as word, i (i)}
                    <span
                        data-tlxk="cta-type-word"
                        style:--word-index={i}
                        style:--chars={word.length}
                        class="relative opacity-0 col-start-1 row-start-1 last:opacity-100"
                    >
                        <span
                            class="block rounded-[0.12em] bg-action px-[0.1em] whitespace-nowrap text-action-foreground [clip-path:inset(-0.1em_var(--cta-cut)_-0.1em_0)]"
                        >
                            {word}
                        </span>
                        <span
                            data-tlxk="cta-type-caret"
                            class="absolute inset-y-[0.08em] right-(--cta-cut) hidden w-[0.06em] motion-safe:block translate-x-full bg-background"
                        ></span>
                    </span>
                {/each}
            </span>
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-balance text-background/70">
                {description}
            </p>
        {/if}

        <div
            class="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
        >
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton
                    size="lg"
                    href={primary.href}
                    {effect}
                    class="bg-action text-action-foreground [--action-fill-text:var(--foreground)] [--action-fill:var(--background)] hover:bg-[color-mix(in_oklab,var(--action),black_12%)]"
                >
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <a
                        href={secondary.href}
                        class="inline-flex items-center gap-1.5 rounded-sm font-medium text-background/80 underline-offset-4 outline-none hover:text-background hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {secondary.label}
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                {/if}
            {/if}
        </div>
    </div>
</section>
