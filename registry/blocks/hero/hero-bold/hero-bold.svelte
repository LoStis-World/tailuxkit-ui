<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type HeroStat = { value: string; label: string };

    export type HeroBoldProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        lines?: string[];
        description?: string;
        primary?: HeroLink | null;
        secondary?: HeroLink | null;
        stats?: HeroStat[];
        image?: string;
        imageAlt?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Independent climbing gym',
        lines = ['Climb', 'higher', 'every', 'week'],
        description = 'Forty new routes a month, coaching for every level and a café that stays open after the last session.',
        primary = { label: 'Book a first visit', href: '#' },
        secondary = { label: 'See the walls', href: '#' },
        stats = [
            { value: '240', label: 'routes on the walls' },
            { value: '18 m', label: 'lead wall' },
            { value: '6–23', label: 'open every day' },
        ],
        image,
        imageAlt = '',
        media,
        class: className,
        ...restProps
    }: HeroBoldProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-bold"
    {...restProps}
    class={cn('px-6 py-16 sm:px-10 lg:py-24', className)}
>
    <div
        class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    >
        <div>
            {#if eyebrow}
                <p
                    class="mb-6 text-sm font-medium tracking-wide text-muted-foreground uppercase"
                >
                    {eyebrow}
                </p>
            {/if}
            <Heading
                as="h1"
                class="mb-0 text-[clamp(3.5rem,1.5rem+7vw,8rem)]/[0.85] font-black tracking-[-0.04em] uppercase"
            >
                {#each lines as line, i (i)}
                    <span
                        class={cn(
                            'block',
                            i % 2 === 1 &&
                                'text-transparent [-webkit-text-stroke:max(1.5px,0.025em)_var(--foreground)]',
                        )}
                    >
                        {line}
                    </span>
                {/each}
            </Heading>

            {#if description}
                <p
                    class="mt-8 max-w-md text-pretty text-muted-foreground sm:text-lg"
                >
                    {description}
                </p>
            {/if}

            {#if primary || secondary}
                <div class="mt-8 flex flex-wrap gap-3">
                    {#if primary}
                        <a
                            href={primary.href}
                            class="inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-semibold tracking-wide text-primary-foreground uppercase outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {primary.label}
                        </a>
                    {/if}
                    {#if secondary}
                        <a
                            href={secondary.href}
                            class="inline-flex h-12 items-center rounded-full border-2 border-foreground px-6 text-sm font-semibold tracking-wide uppercase outline-none transition-colors hover:bg-foreground hover:text-background focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {secondary.label}
                        </a>
                    {/if}
                </div>
            {/if}
        </div>

        <div
            class="relative aspect-4/5 overflow-clip rounded-[2rem] bg-muted [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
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
                    class="size-full bg-foreground/10"
                ></div>
            {/if}
        </div>
    </div>

    {#if stats.length}
        <dl
            class="mx-auto mt-16 grid max-w-7xl gap-6 border-t-2 border-foreground pt-6 sm:grid-cols-3"
        >
            {#each stats as stat (stat.label)}
                <div class="flex flex-col-reverse gap-1">
                    <dt class="text-sm text-muted-foreground">{stat.label}</dt>
                    <dd
                        class="font-heading text-4xl font-black tracking-[-0.03em]"
                    >
                        {stat.value}
                    </dd>
                </div>
            {/each}
        </dl>
    {/if}
</section>
