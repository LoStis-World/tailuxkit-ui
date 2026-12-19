<script lang="ts" module>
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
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
        class: className,
        ...restProps
    }: CtaChecklistProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-checklist"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="grid gap-10 rounded-[calc(var(--radius)*3)] border bg-card p-6 sm:p-12 md:grid-cols-2 md:gap-16"
    >
        <div class="flex flex-col">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
            {#if link}
                <a
                    href={link.href}
                    class="mt-8 w-fit rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50 md:mt-auto"
                >
                    {link.label}
                </a>
            {/if}
            {#if note}
                <p class="mt-3 text-sm text-muted-foreground">{note}</p>
            {/if}
        </div>
        <div>
            <Heading
                as="h3"
                class="mb-4 text-sm font-medium text-muted-foreground"
            >
                {listTitle}
            </Heading>
            <ul role="list" class="divide-y border-y">
                {#each items as item (item)}
                    <li class="flex items-start gap-3 py-3.5">
                        <span
                            aria-hidden="true"
                            class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="3"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="size-3"
                            >
                                <path d="m5 12 5 5 9-10" />
                            </svg>
                        </span>
                        {item}
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</section>
