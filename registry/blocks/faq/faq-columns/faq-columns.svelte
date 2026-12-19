<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqColumnsItem = {
        question: string;
        answer: string;
    };

    export type FaqColumnsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FaqColumnsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'FAQ',
        title = 'Questions we hear every week',
        description = 'All the answers in one place. Still stuck? Write to support and a person answers.',
        items = [
            {
                question: 'Can I import my old photos?',
                answer: 'Yes. Upload a folder or connect your old cloud, and your albums and dates come along.',
            },
            {
                question: 'Does my family need an account?',
                answer: 'No. They get an email with a link, open the album in their browser and download any photo they like.',
            },
            {
                question: 'How much space do I get?',
                answer: 'Every plan starts with 200 GB. The larger plans go up to 2 TB.',
            },
            {
                question: 'What happens if I cancel?',
                answer: 'You keep read-only access for a year and can download every photo at any time.',
            },
            {
                question: 'Is my data stored in Europe?',
                answer: 'Yes. Everything is stored in Frankfurt and backed up in Amsterdam.',
            },
            {
                question: 'Can I share my library with a partner?',
                answer: 'Invite them for free. They can see and download everything, but not delete photos.',
            },
        ],
        class: className,
        ...restProps
    }: FaqColumnsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="faq-columns"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-14 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <dl class="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {#each items as item (item.question)}
            <div class="border-t pt-6">
                <dt class="font-heading text-lg/snug font-semibold">
                    {item.question}
                </dt>
                <dd class="mt-3 text-pretty text-muted-foreground">
                    {item.answer}
                </dd>
            </div>
        {/each}
    </dl>
</section>
