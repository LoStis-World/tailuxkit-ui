<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsNotesItem = {
        quote: string;
        name: string;
        role?: string;
    };

    export type TestimonialsNotesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        items?: TestimonialsNotesItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Left on the pinboard by the till',
        description = 'People write on whatever is lying around. We keep all of it.',
        items = [
            {
                quote: 'Best cinnamon bun in town. I have checked the others.',
                name: 'Ruben',
                role: 'Every Saturday',
            },
            {
                quote: 'You remembered my order after two visits. My brother still cannot.',
                name: 'Leila',
                role: 'Flat white, oat',
            },
            {
                quote: 'Wrote my whole thesis at the table by the window. Sorry about the crumbs.',
                name: 'Mikkel',
                role: 'Now a doctor',
            },
            {
                quote: 'My daughter calls it the bread museum.',
                name: 'Giulia',
                role: 'With Emma, 4',
            },
            {
                quote: 'Please never change the chairs.',
                name: 'Anonymous',
                role: 'Knows who they are',
            },
            {
                quote: 'Sold out at ten. I was angry, then I came at nine.',
                name: 'Hassan',
                role: 'Early now',
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsNotesProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-notes"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-16 max-w-4xl sm:mb-20 text-center">
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <ul role="list" class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {#each items as item, i (i)}
            <li
                data-tlxk="testimonials-notes-item"
                style:--hue={[95, 20, 150, 235, 320][i % 5]}
                style:--turn="{[-2.5, 1.5, -1, 2.5, -1.8, 1][i % 6]}deg"
                class="relative rotate-(--turn) drop-shadow-lg before:absolute before:-top-3 before:left-1/2 before:z-1 before:h-6 before:w-24 before:-translate-x-1/2 before:-rotate-2 before:bg-[oklch(0.95_0.02_95/0.75)] hover:rotate-0 motion-safe:transition-[rotate] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-lg:even:top-6 lg:nth-[3n+2]:top-8"
            >
                <figure
                    class="corner-peel flex flex-col justify-between gap-6 bg-[oklch(0.9_0.08_var(--hue))] p-6 pt-8 max-sm:min-h-44 sm:aspect-6/5 text-[oklch(0.27_0.04_var(--hue))]"
                >
                    <blockquote class="leading-snug font-medium text-pretty">
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption class="text-sm">
                        <span class="font-semibold">{item.name}</span>
                        {#if item.role}
                            <span class="block">{item.role}</span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
