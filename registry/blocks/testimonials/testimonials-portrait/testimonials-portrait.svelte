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

    export type TestimonialsPortraitProps<T extends Testimonial = Testimonial> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            items?: T[];
            media?: Snippet<[item: T, index: number]>;
            label?: string;
        };
</script>

<script lang="ts" generics="T extends Testimonial = Testimonial">
    import { Picture } from '@/components/picture';
    import { cn } from '@/lib/utils.js';

    const defaultItems: Testimonial[] = [
        {
            quote: 'They picked the bike up from my office at nine and brought it back at five with new brakes. I did not have to take a single hour off.',
            name: 'Ingrid Solberg',
            role: 'Commutes 14 km a day',
        },
        {
            quote: 'The mechanic sent me a photo of the worn chain before changing it, with the price. No surprises on the bill, which is a first for me.',
            name: 'Jonas Weber',
            role: 'Road cyclist',
        },
        {
            quote: 'We have twelve cargo bikes for deliveries. One plan covers all of them, and a broken one is fixed or swapped the same day.',
            name: 'Amara Okafor',
            role: 'Runs a bakery with three shops',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'What riders say',
        items = defaultItems as T[],
        label = 'Customer quotes',
        media,
        class: className,
        ...restProps
    }: TestimonialsPortraitProps<T> = $props();

    const uid = $props.id();
    const pad = (n: number) => String(n).padStart(2, '0');
    const arrow =
        'grid size-14 place-items-center rounded-full border transition-colors duration-300';
</script>

{#snippet chevron(back: boolean)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class={cn('size-4', back && 'rotate-180')}
    >
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="testimonials-portrait"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div role="radiogroup" aria-label={label} class="grid">
        {#each items as item, i (item.name)}
            <input
                type="radio"
                name="{uid}-quote"
                id="{uid}-{i}"
                value={i}
                checked={i === 0}
                aria-label="{pad(i + 1)} of {pad(items.length)}: {item.name}"
                class="sr-only"
            />
            <div
                data-tlxk="testimonials-portrait-slide"
                class="invisible grid gap-8 rounded-[calc(var(--radius)*3)] opacity-0 transition-[opacity,visibility] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] col-start-1 row-start-1 motion-reduce:transition-none md:grid-cols-[minmax(0,2fr)_3fr] md:gap-14 [:checked+&]:visible [:checked+&]:opacity-100 [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50 [:focus-visible+&]:ring-offset-8 [:focus-visible+&]:ring-offset-background"
            >
                <div
                    class="relative aspect-[4/5] max-h-[40rem] overflow-clip rounded-[calc(var(--radius)*3)] bg-[oklch(0.86_0_0)] dark:bg-[oklch(0.32_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if media}
                        {@render media(item, i)}
                    {:else if item.avatar}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 29.5}rem, (min-width: 48rem) ${zoom * 36}vw, ${zoom * 95}vw`}
                            src={item.avatar}
                            alt=""
                        />
                    {:else}
                        <div aria-hidden="true" class="absolute inset-0">
                            <span
                                class="absolute top-[22%] left-1/2 size-[34%] -translate-x-1/2 rounded-full bg-[oklch(0.78_0_0)] dark:bg-[oklch(0.4_0_0)]"
                            ></span>
                            <span
                                class="absolute -bottom-[8%] left-1/2 h-[42%] w-[76%] -translate-x-1/2 rounded-t-full bg-[oklch(0.78_0_0)] dark:bg-[oklch(0.4_0_0)]"
                            ></span>
                        </div>
                    {/if}
                </div>
                <div class="flex flex-col">
                    {#if eyebrow}
                        <p class="text-sm font-medium text-muted-foreground">
                            {eyebrow}
                        </p>
                    {/if}
                    <figure>
                        <blockquote
                            class="mt-6 font-heading text-[clamp(1.5rem,1.1rem+1.4vw,2.375rem)]/[1.2] font-medium tracking-tight text-pretty"
                        >
                            <p>{item.quote}</p>
                        </blockquote>
                        <figcaption class="mt-8">
                            <span class="block font-semibold">{item.name}</span>
                            {#if item.role}
                                <span
                                    class="block text-sm text-muted-foreground"
                                >
                                    {item.role}
                                </span>
                            {/if}
                        </figcaption>
                    </figure>
                    <div
                        class="mt-auto flex items-center justify-between gap-4 border-t pt-6 max-md:mt-10"
                    >
                        <p
                            aria-hidden="true"
                            class="text-sm text-muted-foreground tabular-nums"
                        >
                            <span class="text-2xl text-foreground">
                                {pad(i + 1)}
                            </span>
                            / {pad(items.length)}
                        </p>
                        <div aria-hidden="true" class="flex gap-2">
                            <label
                                for="{uid}-{(i - 1 + items.length) %
                                    items.length}"
                                class={cn(
                                    arrow,
                                    'cursor-pointer hover:bg-muted',
                                )}
                            >
                                {@render chevron(true)}
                            </label>
                            <label
                                for="{uid}-{(i + 1) % items.length}"
                                class={cn(
                                    arrow,
                                    'cursor-pointer border-primary bg-primary text-primary-foreground hover:bg-primary/90',
                                )}
                            >
                                {@render chevron(false)}
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        {/each}
    </div>
</section>
