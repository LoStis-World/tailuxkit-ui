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
    import { Picture } from '@/components/picture';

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
        eyebrow = 'From our customers',
        title = 'Freelancers who stopped fighting their website',
        description,
        items = defaultItems as T[],
        media,
        class: className,
        ...restProps
    }: TestimonialsGridProps<T> = $props();

    const shortest = $derived(
        items.reduce<T | undefined>(
            (best, item) =>
                item.quote.length < (best?.quote.length ?? 45) ? item : best,
            undefined,
        ),
    );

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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if eyebrow}
        <p class="mb-5 text-sm font-medium text-muted-foreground">{eyebrow}</p>
    {/if}
    <Heading display as="h2" class="mb-0 max-w-5xl text-balance">
        {title}
    </Heading>
    {#if description}
        <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <ul role="list" class="mt-12 flex flex-wrap gap-2 sm:mt-16">
        {#each items as item, i (item.name)}
            <li
                data-tlxk="testimonials-grid-item"
                data-featured={item === shortest || undefined}
                class="group/quote view-track flex min-w-0 shrink grow basis-72 data-featured:grow-2 data-featured:basis-120"
            >
                <figure
                    class="@container flex min-h-64 w-full flex-col justify-between gap-12 rounded-[calc(var(--radius)*3)] bg-muted p-7 view-steps [--clip-from:inset(5%_4%_round_3.5rem)] [--clip-to:inset(0_round_calc(var(--radius)*3))] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-clip] [--view-to:0.4] group-data-featured/quote:bg-primary group-data-featured/quote:text-primary-foreground sm:p-8"
                >
                    <blockquote
                        class="text-pretty group-data-featured/quote:font-heading group-data-featured/quote:font-medium group-data-featured/quote:tracking-tight group-data-featured/quote:text-[clamp(2.25rem,14cqw,5.5rem)]/[1] group-data-featured/quote:wrap-break-word group-data-featured/quote:text-balance"
                    >
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption class="flex items-center gap-3">
                        {#if media}
                            <div
                                class="size-12 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                            >
                                {@render media(item, i)}
                            </div>
                        {:else if item.avatar}
                            <Picture
                                sizes="3rem"
                                src={item.avatar}
                                alt=""
                                class="size-12 shrink-0 rounded-full object-cover"
                            />
                        {:else}
                            <span
                                aria-hidden="true"
                                class="grid size-12 shrink-0 place-items-center rounded-full bg-current/10 text-sm font-medium"
                            >
                                {initials(item.name)}
                            </span>
                        {/if}
                        <span class="flex flex-col text-sm">
                            <span class="font-medium">{item.name}</span>
                            {#if item.role}
                                <span
                                    class="text-muted-foreground group-data-featured/quote:text-primary-foreground/85"
                                >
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
