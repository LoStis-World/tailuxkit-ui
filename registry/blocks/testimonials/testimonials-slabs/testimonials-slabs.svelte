<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsSlabsItem = {
        quote: string;
        name: string;
        role?: string;
        company?: string;
    };

    export type TestimonialsSlabsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: TestimonialsSlabsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Studios that moved their invoices here',
        items = [
            {
                quote: 'I used to spend the first Monday of the month on invoices. Now it is a coffee and four clicks.',
                name: 'Nadia Rahman',
                role: 'Owner',
                company: 'Rahman Ceramics',
            },
            {
                quote: 'Clients pay from the link in the mail. We stopped writing reminders in March and have not missed it.',
                name: 'Oskar Lind',
                role: 'Partner',
                company: 'Lind & Falk',
            },
            {
                quote: 'My accountant asked which program I had switched to. She has never asked me anything else.',
                name: 'Beatriz Moura',
                role: 'Illustrator',
                company: 'Studio Moura',
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsSlabsProps = $props();

    const tones = [
        'bg-primary text-primary-foreground',
        'bg-foreground text-background',
        'bg-secondary text-secondary-foreground',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-slabs"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading display as="h2" class="mb-12 max-w-4xl text-balance sm:mb-16">
        {title}
    </Heading>
    <ul role="list" class="grid gap-4">
        {#each items as item, i (item.name)}
            <li
                data-tlxk="testimonials-slabs-item"
                style:--i={i}
                class={cn(
                    'top-[calc(var(--slabs-top,5rem)+var(--i)*0.75rem)] rounded-[calc(var(--radius)*3)] [@media(min-height:44rem)]:sticky',
                    tones[i % tones.length],
                )}
            >
                <figure
                    class="flex min-h-80 flex-col justify-between gap-12 p-6 sm:min-h-104 sm:p-12"
                >
                    <blockquote
                        class="max-w-5xl font-heading text-[clamp(1.75rem,4.4vw,3.75rem)]/[1.1] font-medium tracking-tight text-pretty"
                    >
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption
                        class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"
                    >
                        <span>
                            <span class="block font-semibold">{item.name}</span>
                            {#if item.role}
                                <span class="block">{item.role}</span>
                            {/if}
                        </span>
                        {#if item.company}
                            <span
                                class="font-heading text-xl font-semibold tracking-tight"
                            >
                                {item.company}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
