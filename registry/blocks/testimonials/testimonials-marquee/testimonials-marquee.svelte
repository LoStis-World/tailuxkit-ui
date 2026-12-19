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

    export type TestimonialsMarqueeProps<T extends Testimonial = Testimonial> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            items?: T[];
            media?: Snippet<[item: T, index: number]>;
            duration?: string;
            pauseLabel?: string;
        };
</script>

<script lang="ts" generics="T extends Testimonial = Testimonial">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Marquee } from '@/components/marquee';

    const defaultItems: Testimonial[] = [
        {
            quote: 'I upload a project and the layout sorts itself out.',
            name: 'Mara Lindqvist',
            role: 'Illustrator',
        },
        {
            quote: 'Setup took one evening, and that included moving four years of projects.',
            name: 'Tomás Reyes',
            role: 'Web developer',
        },
        {
            quote: 'New clients find me through the site now. I barely send cold emails.',
            name: 'Priya Nair',
            role: 'Studio lead, Fieldnote',
        },
        {
            quote: 'I add new work from my phone between jobs. It takes two minutes.',
            name: 'Aiko Tanaka',
            role: 'Translator',
        },
        {
            quote: 'I have not opened the settings since the first week.',
            name: 'Sam Okafor',
            role: 'Product designer',
        },
        {
            quote: 'Private pages for client drafts were the reason I switched.',
            name: 'Lena Fischer',
            role: 'Copywriter',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Testimonials',
        title = 'What people say after a month',
        description,
        items = defaultItems as T[],
        duration = '60s',
        pauseLabel = 'Pause motion',
        media,
        class: className,
        ...restProps
    }: TestimonialsMarqueeProps<T> = $props();

    const half = $derived(Math.ceil(items.length / 2));
    const rows = $derived([
        items,
        [...items.slice(half), ...items.slice(0, half)],
    ]);

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }
</script>

{#snippet card(item: T)}
    <figure
        class="flex w-80 shrink-0 flex-col gap-5 self-stretch rounded-3xl border bg-card p-6 text-card-foreground"
    >
        <blockquote class="text-pretty">
            <p>{item.quote}</p>
        </blockquote>
        <figcaption class="mt-auto flex items-center gap-3">
            {#if media}
                <div
                    class="size-9 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {@render media(item, items.indexOf(item))}
                </div>
            {:else if item.avatar}
                <img
                    src={item.avatar}
                    alt=""
                    class="size-9 shrink-0 rounded-full object-cover"
                />
            {:else}
                <span
                    aria-hidden="true"
                    class="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium text-muted-foreground"
                >
                    {initials(item.name)}
                </span>
            {/if}
            <span class="flex flex-col text-sm">
                <span class="font-medium">{item.name}</span>
                {#if item.role}
                    <span class="text-muted-foreground">{item.role}</span>
                {/if}
            </span>
        </figcaption>
    </figure>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="testimonials-marquee"
    {...restProps}
    class={cn('group/testimonials py-16 sm:py-24', className)}
>
    <div class="mx-auto max-w-2xl px-4 text-center sm:px-6">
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

    <div
        class="mt-12 flex flex-col gap-6 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
    >
        {#each rows as row, i (i)}
            {#if row.length > 0}
                <Marquee
                    {duration}
                    gap="1.5rem"
                    pauseOnHover
                    direction={i === 0 ? 'forwards' : 'backwards'}
                    aria-hidden={i > 0 ? 'true' : undefined}
                    class="motion-reduce:overflow-x-auto group-has-[[data-testimonials-pause]:checked]/testimonials:*:paused"
                >
                    {#each row as item (item.name)}
                        {@render card(item)}
                    {/each}
                </Marquee>
            {/if}
        {/each}
    </div>

    <label
        class="mx-auto mt-8 flex w-fit cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm text-muted-foreground transition-colors select-none hover:text-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 motion-reduce:hidden"
    >
        <input type="checkbox" class="sr-only" data-testimonials-pause />
        <span class="sr-only">{pauseLabel}</span>
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="size-3.5 fill-current group-has-[[data-testimonials-pause]:checked]/testimonials:hidden"
        >
            <rect x="3.5" y="3" width="3" height="10" rx="0.75" />
            <rect x="9.5" y="3" width="3" height="10" rx="0.75" />
        </svg>
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="hidden size-3.5 fill-current group-has-[[data-testimonials-pause]:checked]/testimonials:block"
        >
            <path
                d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"
            />
        </svg>
        <span
            aria-hidden="true"
            class="group-has-[[data-testimonials-pause]:checked]/testimonials:hidden"
        >
            Pause
        </span>
        <span
            aria-hidden="true"
            class="hidden group-has-[[data-testimonials-pause]:checked]/testimonials:inline"
        >
            Play
        </span>
    </label>
</section>
