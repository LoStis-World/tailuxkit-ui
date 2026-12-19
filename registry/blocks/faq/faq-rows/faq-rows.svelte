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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading
            as="h2"
            class="mb-0 text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
        >
            {title}
        </Heading>
    </div>

    <dl class="border-t">
        {#each items as item, i (item.question)}
            <div
                data-tlxk="faq-rows-item"
                class="grid gap-3 border-b py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8 md:py-10"
            >
                <dt
                    class="font-heading relative text-2xl font-medium tracking-tight text-balance sm:text-3xl md:ps-16"
                >
                    <span
                        aria-hidden="true"
                        class="mb-2 block tabular-nums text-sm font-normal tracking-normal text-muted-foreground md:absolute md:top-2 md:left-0 md:mb-0"
                    >
                        {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.question}
                </dt>
                <dd
                    class="text-pretty text-muted-foreground md:pt-1.5 md:text-lg"
                >
                    {item.answer}
                </dd>
            </div>
        {/each}
    </dl>
</section>
