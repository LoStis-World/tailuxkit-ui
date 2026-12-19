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
        title = 'What people say',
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
    class={cn(
        'relative isolate overflow-clip px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div
        aria-hidden="true"
        class="absolute inset-0 -z-1 bg-[radial-gradient(70%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_70%)]"
    ></div>
    <div
        aria-hidden="true"
        class="absolute inset-x-0 top-0 -z-1 h-80 [mask-image:linear-gradient(#000,transparent)] bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px)] bg-size-[4rem_4rem] bg-center"
    ></div>

    <div class="mx-auto max-w-2xl text-center">
        <Heading as="h2" display class="mb-0 font-normal tracking-tight">
            {title}
        </Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul class="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
        {#each items as item, i (item.name)}
            <li>
                <figure
                    class="flex h-full flex-col rounded-3xl border border-foreground/10 bg-card/60 p-6 text-card-foreground shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_10%,transparent)] backdrop-blur-md sm:p-8"
                >
                    <figcaption>
                        {#if media}
                            <div
                                class="size-16 overflow-clip rounded-full ring-4 ring-background/60 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                            >
                                {@render media(item, i)}
                            </div>
                        {:else if item.avatar}
                            <img
                                src={item.avatar}
                                alt=""
                                class="size-16 rounded-full object-cover ring-4 ring-background/60"
                            />
                        {:else}
                            <span
                                aria-hidden="true"
                                class="grid size-16 place-items-center rounded-full bg-linear-to-br from-primary to-primary/50 text-lg font-semibold text-primary-foreground ring-4 ring-background/60"
                            >
                                {initials(item.name)}
                            </span>
                        {/if}
                        <span class="mt-6 block font-semibold">
                            {item.name}
                        </span>
                        {#if item.role}
                            <span
                                class="mt-1 block text-sm text-muted-foreground"
                            >
                                {item.role}
                            </span>
                        {/if}
                    </figcaption>
                    <blockquote class="mt-4 text-sm/relaxed text-pretty">
                        <p>{item.quote}</p>
                    </blockquote>
                </figure>
            </li>
        {/each}
    </ul>
</section>
