<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type HeroStrip = {
        title: string;
        caption?: string;
        image?: PictureSource;
        href?: string;
    };

    export type HeroStripsProps<T extends HeroStrip = HeroStrip> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            primary?: HeroLink;
            effect?: ActionButtonEffect;
            secondary?: HeroLink | null;
            actions?: Snippet;
            strips?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends HeroStrip = HeroStrip">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultStrips: HeroStrip[] = [
        { title: 'Live sound', caption: 'Festivals and tours', href: '#' },
        { title: 'Recording', caption: 'Two rooms, one tape', href: '#' },
        { title: 'Publishing', caption: 'Rights and royalties', href: '#' },
        { title: 'Management', caption: 'Bookings and press', href: '#' },
    ];

    const shades = [
        'bg-[oklch(0.3_0_0)]',
        'bg-[oklch(0.36_0_0)]',
        'bg-[oklch(0.26_0_0)]',
        'bg-[oklch(0.33_0_0)]',
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Independent music, one team',
        title = 'From first idea to the stage',
        description = 'Booking, recording and publishing for independent artists, from one team that answers its phone.',
        primary = { label: 'See our work', href: '#' },
        secondary = { label: 'Get in touch', href: '#' },
        actions,
        strips = defaultStrips as T[],
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroStripsProps<T> = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-strips"
    {...restProps}
    class={cn(
        'grid min-h-[min(44rem,88svh)] w-full grid-cols-[minmax(0,1fr)] overflow-clip lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]',
        className,
    )}
>
    <div
        class="flex flex-col justify-center px-4 py-16 sm:px-10 sm:py-20 lg:px-16"
    >
        {#if eyebrow}
            <p
                class="mb-5 self-start text-sm font-medium text-muted-foreground"
            >
                {eyebrow}
            </p>
        {/if}

        <Heading display as="h1" class="mb-0 max-w-[14ch] text-balance">
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-md text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <ul
        role="list"
        class="group/list flex min-h-80 gap-px bg-border max-lg:h-104"
    >
        {#each strips as strip, i (strip.title)}
            <li
                class="relative min-w-12 basis-0 overflow-clip [--open:0] first:[--open:1] hover:[--open:1] has-focus-visible:[--open:1] [&:first-child:has(~li:hover)]:[--open:0] [&:first-child:has(~li_:focus-visible)]:[--open:0] grow-[calc(1+3*var(--open))] transition-[flex-grow] duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] group-hover/list:delay-120 motion-reduce:transition-none"
            >
                <div
                    class="absolute inset-0 bg-neutral-900 after:absolute after:inset-0 after:bg-black after:opacity-[calc(0.55-0.35*var(--open))] after:transition-opacity after:duration-500 motion-reduce:after:transition-none [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if media}
                        {@render media(strip, i)}
                    {:else if strip.image}
                        <Picture
                            src={strip.image}
                            sizes={(_, ratio) =>
                                `(min-width: 64rem) max(34vw, min(${ratio * 100}vh, ${ratio * 52}rem)), max(60vw, ${ratio * 26}rem)`}
                            alt=""
                            loading="lazy"
                            class="size-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn('size-full', shades[i % shades.length])}
                        ></div>
                    {/if}
                </div>

                <svelte:element
                    this={strip.href ? 'a' : 'div'}
                    href={strip.href}
                    class="relative flex h-full flex-col justify-between p-4 text-white outline-none focus-visible:ring-[3px] focus-visible:ring-white/60 focus-visible:ring-inset sm:p-5"
                >
                    <span
                        class="font-medium tracking-tight whitespace-nowrap [writing-mode:vertical-rl] rotate-180 self-start"
                    >
                        {strip.title}
                    </span>
                    {#if strip.caption}
                        <span
                            class="whitespace-nowrap opacity-(--open) transition-opacity duration-[calc(150ms+350ms*var(--open))] delay-[calc(200ms*var(--open))] motion-reduce:transition-none"
                        >
                            {strip.caption}
                        </span>
                    {/if}
                </svelte:element>
            </li>
        {/each}
    </ul>
</section>
