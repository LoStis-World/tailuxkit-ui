<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaChecklistProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        link?: { label: string; href: string } | null;
        note?: string;
        listTitle?: string;
        items?: string[];
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Free for 30 days',
        title = 'Try every language before you pick one',
        link = { label: 'Start the free month', href: '#' },
        note = 'No card needed. Cancel with one tap.',
        listTitle = 'Included in the trial',
        items = [
            'All 24 languages and every course level',
            'Speaking practice with instant feedback',
            'Offline lessons for flights and trains',
            'A placement test that skips what you know',
            'Progress that carries over if you stay',
        ],
        effect = 'none',
        class: className,
        ...restProps
    }: CtaChecklistProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-checklist"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div
        class="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20"
    >
        <div class="lg:sticky lg:top-28 lg:self-start">
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <Heading display as="h2" class="mb-0 text-balance">
                {title}
            </Heading>
            {#if link}
                <ActionButton size="lg" href={link.href} {effect} class="mt-9">
                    {link.label}
                </ActionButton>
            {/if}
            {#if note}
                <p class="mt-4 text-sm text-muted-foreground">{note}</p>
            {/if}
        </div>
        <div>
            <Heading
                as="h3"
                class="mb-2 text-sm font-medium text-muted-foreground"
            >
                {listTitle}
            </Heading>
            <ul role="list" class="divide-y">
                {#each items as item (item)}
                    <li
                        data-tlxk="cta-checklist-item"
                        class="view-track flex items-start gap-4 py-5"
                    >
                        <span
                            aria-hidden="true"
                            class="relative isolate grid size-9 shrink-0 place-items-center rounded-full bg-foreground/10 text-primary-foreground before:absolute before:inset-0 before:-z-1 before:rounded-full before:bg-primary before:view-steps before:[--scale-from:0] before:[--scale-to:1] before:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] before:[--view-edge:cover] before:[--view-from:0.08] before:[--view-steps:view-scale] before:[--view-to:0.34] sm:size-11"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="size-5 view-steps [--clip-from:inset(0_100%_0_0)] [--clip-to:inset(0)] [--view-edge:cover] [--view-from:0.08] [--view-steps:view-clip] [--view-to:0.34] sm:size-6"
                            >
                                <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                        </span>
                        <span
                            class="self-center text-pretty view-steps [--ink-from:var(--muted-foreground)] [--view-edge:cover] [--view-from:0.08] [--view-steps:view-ink] [--view-to:0.34]"
                        >
                            {item}
                        </span>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</section>
