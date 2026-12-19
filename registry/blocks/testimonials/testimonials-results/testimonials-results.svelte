<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsResultsItem = {
        result: string;
        resultLabel: string;
        quote: string;
        name: string;
        role?: string;
    };

    export type TestimonialsResultsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        items?: TestimonialsResultsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Results, in their words',
        title = 'Less time without a bike',
        items = [
            {
                result: 'Same day',
                resultLabel: 'repairs, down from three days',
                quote: 'They collect it from the office in the morning and it is back before I leave.',
                name: 'Ingrid Solberg',
                role: 'Commuter',
            },
            {
                result: '12',
                resultLabel: 'cargo bikes on one plan',
                quote: 'A broken bike is swapped for a spare the same day, so deliveries never stop.',
                name: 'Amara Okafor',
                role: 'Bakery owner',
            },
            {
                result: '€0',
                resultLabel: 'surprises on the bill',
                quote: 'Every part is approved by me with a photo and a price before they fit it.',
                name: 'Jonas Weber',
                role: 'Road cyclist',
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsResultsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-results"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ul role="list" class="grid gap-4 md:grid-cols-3">
        {#each items as item (item.name)}
            <li
                data-tlxk="testimonials-results-item"
                class="flex flex-col rounded-[calc(var(--radius)*2.5)] border bg-card text-card-foreground"
            >
                <p class="border-b p-6">
                    <span
                        class="block font-heading text-5xl font-semibold tracking-tight text-primary tabular-nums"
                    >
                        {item.result}
                    </span>
                    <span class="mt-1 block text-sm text-muted-foreground">
                        {item.resultLabel}
                    </span>
                </p>
                <figure class="flex grow flex-col p-6">
                    <blockquote class="text-pretty">
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption class="mt-auto pt-6 text-sm">
                        <span class="block font-semibold">{item.name}</span>
                        {#if item.role}
                            <span class="block text-muted-foreground">
                                {item.role}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
