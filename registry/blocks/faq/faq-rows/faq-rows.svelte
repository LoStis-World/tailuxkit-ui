<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqRowsItem = { question: string; answer: string };

    export type FaqRowsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        items?: FaqRowsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Good to know',
        title = 'Questions, answered plainly',
        items = [
            {
                question: 'Is my library private?',
                answer: 'Yes. Nobody sees a photo unless you share the album it is in, and you can stop sharing at any time.',
            },
            {
                question: 'Will it slow down my phone?',
                answer: 'Uploads wait for Wi-Fi and a charger by default. You can change both in the settings.',
            },
            {
                question: 'What if I lose my phone?',
                answer: 'Sign in on a new one and your whole library is there, including the albums you shared.',
            },
            {
                question: 'Can I try it first?',
                answer: 'The first 15 GB are free for as long as you like. No card needed.',
            },
        ],
        class: className,
        ...restProps
    }: FaqRowsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-rows"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    {#if eyebrow}
        <p class="mb-3 text-sm font-medium text-muted-foreground">{eyebrow}</p>
    {/if}
    <Heading as="h2" class="mb-0">{title}</Heading>

    <dl class="mt-12 sm:mt-16">
        {#each items as item (item.question)}
            <div
                data-tlxk="faq-rows-item"
                class="view-track relative grid gap-5 py-10 before:absolute before:inset-x-0 before:top-0 before:h-px before:origin-left before:bg-foreground/25 before:view-steps before:[--scale-from:0.08_1] before:[--scale-to:1] before:[--view-edge:cover] before:[--view-from:0.05] before:[--view-steps:view-scale] before:[--view-to:0.45] md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:items-end md:gap-16 md:py-14"
            >
                <dt
                    class="font-heading text-[clamp(2rem,1rem+4vw,4.5rem)]/[1.02] font-medium tracking-tight text-balance view-steps [--ink-from:var(--muted-foreground)] [--view-edge:cover] [--view-from:0.15] [--view-steps:view-ink] [--view-to:0.45]"
                >
                    {item.question}
                </dt>
                <dd class="text-pretty text-muted-foreground">
                    {item.answer}
                </dd>
            </div>
        {/each}
    </dl>
</section>
