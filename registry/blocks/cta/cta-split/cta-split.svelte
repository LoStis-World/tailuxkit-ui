<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaLink = { label: string; href: string };

    export type CtaSplitProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: CtaLink;
        secondary?: CtaLink | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Before you pack',
        title = 'Learn the twenty words every trip needs',
        description = 'Ordering, asking the way, saying thank you. Pick a language and start with the first five.',
        primary = { label: 'Start with five words', href: '#' },
        secondary = { label: 'See all languages', href: '#' },
        actions,
        class: className,
        ...restProps
    }: CtaSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-split"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="grid gap-2 lg:min-h-[30rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
        <div
            class="flex flex-col justify-between gap-16 rounded-[calc(var(--radius)*3)] bg-muted p-6 sm:p-10"
        >
            {#if eyebrow}
                <p class="text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <div class="mt-auto">
                <Heading display as="h2" class="mb-0 text-balance">
                    {title}
                </Heading>
                <div
                    class="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-5"
                >
                    {#if description}
                        <p class="max-w-md text-pretty text-muted-foreground">
                            {description}
                        </p>
                    {/if}
                    {#if secondary && !actions}
                        <a
                            href={secondary.href}
                            class="rounded-sm font-medium underline decoration-foreground/30 underline-offset-4 transition-colors duration-300 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {secondary.label}
                        </a>
                    {/if}
                </div>
            </div>
        </div>
        {#if actions}
            <div
                class="flex flex-wrap content-end items-end gap-3 rounded-[calc(var(--radius)*3)] border bg-card p-6 sm:p-10"
            >
                {@render actions()}
            </div>
        {:else}
            <a
                href={primary.href}
                data-tlxk="cta-split-action"
                class="group flex min-h-52 flex-col justify-between gap-10 rounded-[calc(var(--radius)*3)] bg-primary p-6 text-primary-foreground outline-none focus-visible:ring-[4px] focus-visible:ring-ring/50 sm:p-10"
            >
                <span
                    aria-hidden="true"
                    class="size-16 self-end overflow-clip rounded-full bg-primary-foreground text-primary sm:size-20 rtl:-scale-x-100"
                >
                    <svg
                        viewBox="-14 -14 52 52"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-full overflow-visible group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full motion-safe:transition-[translate] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                        <path
                            d="M6 18 18 6M8 6h10v10M-46 70l12-12m-10 0h10v10"
                        />
                    </svg>
                </span>
                <span
                    class="font-heading text-[clamp(2rem,1.4rem+1.8vw,3.25rem)]/[1.02] font-semibold tracking-tight text-balance"
                >
                    {primary.label}
                </span>
            </a>
        {/if}
    </div>
</section>
