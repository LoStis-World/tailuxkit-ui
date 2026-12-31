<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsBeforeItem = {
        name: string;
        role?: string;
        before: string;
        after: string;
    };

    export type TestimonialsBeforeProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        beforeLabel?: string;
        afterLabel?: string;
        items?: TestimonialsBeforeItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Asked twice',
        title = 'The same people, six months apart',
        beforeLabel = 'Before',
        afterLabel = 'Six months later',
        items = [
            {
                name: 'Farah Aziz',
                role: 'Practice manager',
                before: 'The phone rings from eight to ten and nobody gets anything else done.',
                after: 'Two calls this morning. Both were birthday wishes for a colleague.',
            },
            {
                name: 'Piotr Zielinski',
                role: 'Physiotherapist',
                before: 'I find out about a canceled appointment when nobody shows up.',
                after: 'The gap is filled before I have read the message.',
            },
            {
                name: 'Clara Nyström',
                role: 'Reception',
                before: 'We have three calendars, and they disagree.',
                after: 'There is one. I had to look up when we threw out the paper one.',
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsBeforeProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-before"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-4xl sm:mb-16">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
    </div>
    <ul role="list" class="grid gap-10 md:gap-4">
        {#each items as item (item.name)}
            <li data-tlxk="testimonials-before-item">
                <figure
                    class="grid gap-y-4 md:grid-cols-[11rem_1fr_1.35fr] md:items-stretch"
                >
                    <figcaption class="md:py-8 md:pr-6">
                        <span class="block font-semibold">{item.name}</span>
                        {#if item.role}
                            <span class="block text-muted-foreground">
                                {item.role}
                            </span>
                        {/if}
                    </figcaption>
                    <blockquote class="contents">
                        <p
                            class="rounded-t-[calc(var(--radius)*3)] border border-b-0 p-6 text-pretty sm:p-8 text-muted-foreground max-md:-mb-4 md:rounded-l-[calc(var(--radius)*3)] md:rounded-tr-none md:border-r-0 md:border-b"
                        >
                            <span class="mb-3 block text-sm font-medium">
                                {beforeLabel}
                            </span>
                            {item.before}
                        </p>
                        <p
                            class="relative rounded-b-[calc(var(--radius)*3)] bg-primary p-6 font-medium text-pretty sm:p-8 text-primary-foreground before:absolute before:size-4 before:rotate-45 before:bg-primary max-md:before:-top-1.5 max-md:before:left-7 md:rounded-r-[calc(var(--radius)*3)] md:rounded-bl-none md:before:top-1/2 md:before:-left-1.5 md:before:-translate-y-1/2"
                        >
                            <span class="mb-3 block text-sm">
                                {afterLabel}
                            </span>
                            {item.after}
                        </p>
                    </blockquote>
                </figure>
            </li>
        {/each}
    </ul>
</section>
