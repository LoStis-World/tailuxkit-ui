<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsPinsItem = {
        quote: string;
        name: string;
        role?: string;
        x: number;
        y: number;
    };

    export type TestimonialsPinsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        image?: PictureSource;
        alt?: string;
        items?: TestimonialsPinsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Guests, on the spot',
        title = 'What people remember about the place',
        image,
        alt = '',
        items = [
            {
                quote: 'We started at the back door and were on the top before lunch.',
                name: 'Jonas Weber',
                role: 'Stayed in May',
                x: 60,
                y: 24,
            },
            {
                quote: 'Small rooms, big window. You wake up and the mountain is just there.',
                name: 'Aiko Tanaka',
                role: 'Stayed four nights',
                x: 45,
                y: 44,
            },
            {
                quote: 'Our kids spent a whole afternoon counting flowers between the rocks.',
                name: 'Ingrid Solberg',
                role: 'Family of five',
                x: 62,
                y: 63,
            },
            {
                quote: 'The water is cold. Go in anyway, the sauna is warm.',
                name: 'Tomás Reyes',
                role: 'Stayed in October',
                x: 9,
                y: 57,
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsPinsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-pins"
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
    <div class="@container relative">
        <div
            class="grid gap-8 [--picture:100cqw] @3xl:grid-cols-[var(--picture)_1fr] @3xl:gap-0 @3xl:[--picture:50cqw]"
        >
            {#if image}
                <Picture
                    box={4 / 5}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 38.5}rem, (min-width: 64rem) ${zoom * 48}vw, ${zoom * 94}vw`}
                    src={image}
                    {alt}
                    loading="lazy"
                    class="aspect-4/5 w-full rounded-[calc(var(--radius)*3)] object-cover"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="aspect-4/5 rounded-[calc(var(--radius)*3)] bg-linear-to-b from-foreground/10 to-foreground/25"
                ></div>
            {/if}
            <ol role="list" class="grid content-center divide-y @3xl:pl-12">
                {#each items as item, i (item.name)}
                    <li
                        data-tlxk="testimonials-pins-item"
                        class="group flex gap-4 py-6 first:pt-0 last:pb-0"
                    >
                        <span
                            aria-hidden="true"
                            style:--x={item.x / 100}
                            style:--y={item.y / 100}
                            class="absolute top-[calc(var(--picture)*1.25*var(--y))] left-[calc(var(--picture)*var(--x))] grid size-8 -translate-1/2 place-items-center rounded-full rounded-bl-none bg-background text-sm font-semibold text-foreground tabular-nums shadow-lg ring-1 ring-foreground/10 transition-[background-color,color,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-primary group-hover:text-primary-foreground motion-safe:group-hover:scale-125"
                        >
                            {i + 1}
                        </span>
                        <span
                            aria-hidden="true"
                            class="grid size-8 shrink-0 place-items-center rounded-full rounded-bl-none border text-sm font-semibold tabular-nums transition-colors duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                        >
                            {i + 1}
                        </span>
                        <figure class="min-w-0">
                            <blockquote class="text-pretty">
                                <p>{item.quote}</p>
                            </blockquote>
                            <figcaption class="mt-3 text-sm">
                                <span class="font-semibold">{item.name}</span>
                                {#if item.role}
                                    <span class="text-muted-foreground">
                                        · {item.role}
                                    </span>
                                {/if}
                            </figcaption>
                        </figure>
                    </li>
                {/each}
            </ol>
        </div>
    </div>
</section>
