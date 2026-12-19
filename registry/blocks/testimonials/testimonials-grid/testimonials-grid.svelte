<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Testimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: string;
    };

    export type TestimonialsGridProps<T extends Testimonial = Testimonial> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            items?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends Testimonial = Testimonial">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultItems: Testimonial[] = [
        {
            quote: 'I used to spend the last Friday of every month fighting my website. Now I upload a project and the layout sorts itself out.',
            name: 'Mara Lindqvist',
            role: 'Illustrator',
        },
        {
            quote: 'Setup took one evening.',
            name: 'Tomás Reyes',
            role: 'Web developer',
        },
        {
            quote: 'New clients find us through the site. Cold outreach went from a weekly task to something we barely do.',
            name: 'Priya Nair',
            role: 'Studio lead, Fieldnote',
        },
        {
            quote: 'The import brought over four years of projects without a single broken image. That alone sold me.',
            name: 'Jonas Weber',
            role: 'Photographer',
        },
        {
            quote: 'I add new work from my phone between jobs, and clients see it the same day.',
            name: 'Aiko Tanaka',
            role: 'Translator',
        },
        {
            quote: 'It does a few things and does them well. I have not opened the settings since the first week.',
            name: 'Sam Okafor',
            role: 'Product designer',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Testimonials',
        title = 'Freelancers who stopped fighting their website',
        description,
        items = defaultItems as T[],
        media,
        class: className,
        ...restProps
    }: TestimonialsGridProps<T> = $props();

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
    data-tlxk="testimonials-grid"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto max-w-2xl text-center">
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

    <ul class="mt-12 gap-6 sm:columns-2 lg:columns-3">
        {#each items as item, i (item.name)}
            <li class="mb-6 break-inside-avoid">
                <figure
                    class="flex flex-col gap-6 rounded-3xl border bg-card p-6 text-card-foreground sm:p-8"
                >
                    <blockquote class="text-pretty">
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption class="flex items-center gap-3">
                        {#if media}
                            <div
                                class="size-10 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                            >
                                {@render media(item, i)}
                            </div>
                        {:else if item.avatar}
                            <img
                                src={item.avatar}
                                alt=""
                                class="size-10 shrink-0 rounded-full object-cover"
                            />
                        {:else}
                            <span
                                aria-hidden="true"
                                class="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-medium text-muted-foreground"
                            >
                                {initials(item.name)}
                            </span>
                        {/if}
                        <span class="flex flex-col text-sm">
                            <span class="font-medium">{item.name}</span>
                            {#if item.role}
                                <span class="text-muted-foreground">
                                    {item.role}
                                </span>
                            {/if}
                        </span>
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
