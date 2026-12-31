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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if eyebrow}
        <p class="mb-5 text-sm font-medium text-muted-foreground">
            {eyebrow}
        </p>
    {/if}<Heading display as="h2" class="mb-0 max-w-5xl text-balance">
        {title}
    </Heading>
    <ul role="list" class="mt-12 border-t sm:mt-20">
        {#each items as item (item.name)}
            <li
                data-tlxk="testimonials-results-item"
                class="view-track grid gap-x-16 gap-y-6 border-b py-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:py-14"
            >
                <p>
                    <span
                        class="block font-heading text-[clamp(4rem,1.5rem+9vw,10rem)]/[0.9] font-semibold tracking-tighter text-primary tabular-nums wrap-break-word view-steps [--ink-from:color-mix(in_oklab,var(--foreground)_25%,transparent)] [--view-edge:cover] [--view-from:0.12] [--view-steps:view-ink] [--view-to:0.4]"
                    >
                        {item.result}
                    </span>
                    <span class="mt-4 block text-muted-foreground">
                        {item.resultLabel}
                    </span>
                </p>
                <figure>
                    <blockquote class="text-pretty">
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption class="mt-4 text-sm">
                        <span class="font-medium">{item.name}</span>
                        {#if item.role}<span
                                class="block text-muted-foreground"
                            >
                                {item.role}
                            </span>{/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
