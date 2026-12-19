<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type HeroChip = { value: string; label: string };

    export type HeroFloatingProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink | null;
        secondary?: HeroLink | null;
        chips?: HeroChip[];
        image?: string;
        imageAlt?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const spots = [
        'left-0 top-[14%] -translate-x-[45%] -rotate-3',
        'right-0 top-[44%] translate-x-[50%] rotate-2',
        'left-0 bottom-[10%] -translate-x-[35%] rotate-1',
        'right-0 top-[6%] translate-x-[40%] -rotate-2',
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Physiotherapy in the city centre',
        title = 'Move without thinking about it',
        description = 'Treatment plans built around your week, with exercises you can do at home and a therapist who checks in.',
        primary = { label: 'Book an assessment', href: '#' },
        secondary = { label: 'Our treatments', href: '#' },
        chips = [
            { value: '4.9', label: 'average rating' },
            { value: '12', label: 'therapists' },
            { value: 'Same week', label: 'first appointment' },
        ],
        image,
        imageAlt = '',
        media,
        class: className,
        ...restProps
    }: HeroFloatingProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-floating"
    {...restProps}
    class={cn(
        'overflow-clip px-6 py-16 text-center sm:px-10 lg:py-24',
        className,
    )}
>
    <div class="mx-auto flex max-w-3xl flex-col items-center">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading
            as="h1"
            class="mb-0 text-[clamp(2.5rem,1.4rem+4.2vw,5rem)]/[1] font-semibold tracking-[-0.04em] text-balance"
        >
            {title}
        </Heading>
        {#if description}
            <p
                class="mt-6 max-w-xl text-pretty text-muted-foreground sm:text-lg"
            >
                {description}
            </p>
        {/if}
        {#if primary || secondary}
            <div class="mt-8 flex flex-wrap justify-center gap-3">
                {#if primary}
                    <a
                        href={primary.href}
                        class="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {primary.label}
                    </a>
                {/if}
                {#if secondary}
                    <a
                        href={secondary.href}
                        class="inline-flex h-11 items-center rounded-full border bg-background px-6 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {secondary.label}
                    </a>
                {/if}
            </div>
        {/if}
    </div>

    <div class="relative mx-auto mt-14 w-[min(26rem,62vw)]">
        <div
            class="aspect-4/5 overflow-clip rounded-t-[50%_40%] rounded-b-[2rem] bg-muted [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <img
                    src={image}
                    alt={imageAlt}
                    class="size-full object-cover"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="size-full bg-foreground/13"
                ></div>
            {/if}
        </div>

        {#if chips.length}
            <ul role="list">
                {#each chips.slice(0, spots.length) as chip, i (chip.label)}
                    <li
                        class={cn(
                            'absolute flex flex-col items-start rounded-2xl border bg-card/90 px-3 py-2 text-left text-card-foreground shadow-lg backdrop-blur-md transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none sm:px-4 sm:py-3',
                            spots[i],
                        )}
                    >
                        <span
                            class="text-base font-semibold tracking-tight whitespace-nowrap sm:text-xl"
                        >
                            {chip.value}
                        </span>
                        <span
                            class="text-xs whitespace-nowrap text-muted-foreground"
                        >
                            {chip.label}
                        </span>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
</section>
