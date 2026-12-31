<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Testimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: PictureSource;
    };

    export type TestimonialsProfilesProps<T extends Testimonial = Testimonial> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            title?: string;
            description?: string;
            items?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends Testimonial = Testimonial">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultItems: Testimonial[] = [
        {
            quote: 'Since we moved our portfolio here, adding new work takes minutes instead of a weekend.',
            name: 'Sarah Lindqvist',
            role: 'Runs a small design studio',
        },
        {
            quote: 'I tried four tools before this one. It is the first that my clients actually comment on, in a good way.',
            name: 'David Okoro',
            role: 'Project manager',
        },
        {
            quote: 'The contact form alone brought in two new clients in the first month. That paid for the plan.',
            name: 'Emily Carter',
            role: 'Operations lead',
        },
    ];

    let {
        ref = $bindable(null),
        title = 'The people behind the new websites',
        description = 'Freelancers and small teams on how their month changed after switching.',
        items = defaultItems as T[],
        media,
        class: className,
        ...restProps
    }: TestimonialsProfilesProps<T> = $props();

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-profiles"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading display as="h2" class="mb-0 max-w-5xl text-balance">
        {title}
    </Heading>
    {#if description}
        <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <ul role="list" class="mt-12 grid gap-x-5 gap-y-14 sm:mt-16 md:grid-cols-3">
        {#each items as item, i (item.name)}
            <li
                data-tlxk="testimonials-profiles-item"
                class="view-track md:nth-[3n]:mt-12 md:nth-[3n+2]:mt-28"
            >
                <figure>
                    <div
                        class="flex aspect-4/5 items-center justify-center overflow-clip rounded-[calc(var(--radius)*3)] bg-muted font-heading text-7xl font-semibold tracking-tight view-steps [--clip-from:inset(45%_0_0_round_calc(var(--radius)*3))] [--clip-to:inset(0_round_calc(var(--radius)*3))] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-clip] [--view-to:0.42] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {#if media}
                            {@render media(item, i)}
                        {:else if item.avatar}
                            <Picture
                                box={4 / 5}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 25}rem, (min-width: 48rem) ${zoom * 31}vw, ${zoom * 92}vw`}
                                src={item.avatar}
                                alt=""
                            />
                        {:else}
                            <span aria-hidden="true">
                                {initials(item.name)}
                            </span>
                        {/if}
                    </div>
                    <blockquote class="mt-6 text-pretty">
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption class="mt-4 text-sm">
                        <span class="block font-medium">{item.name}</span>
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
