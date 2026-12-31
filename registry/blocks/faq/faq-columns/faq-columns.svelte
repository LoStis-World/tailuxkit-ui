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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div class="max-w-3xl">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <dl
        class="relative mt-16 grid gap-x-24 gap-y-12 before:absolute before:inset-y-0 before:left-1/2 before:w-px before:bg-linear-to-b before:from-foreground/25 before:to-transparent max-md:before:hidden sm:mt-24 md:grid-cols-2 md:gap-y-16"
    >
        {#each items as item (item.question)}
            <div>
                <dt
                    class="font-heading text-2xl/tight font-medium tracking-tight text-balance lg:text-3xl/tight"
                >
                    {item.question}
                </dt>
                <dd class="mt-4 text-pretty text-muted-foreground">
                    {item.answer}
                </dd>
            </div>
        {/each}
    </dl>
</section>
