<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type HeroPicture = {
        title: string;
        caption?: string;
        image?: string;
        href?: string;
    };

    export type HeroTrioProps<T extends HeroPicture = HeroPicture> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            primary?: HeroLink;
            secondary?: HeroLink | null;
            actions?: Snippet;
            pictures?: T[];
            media?: Snippet<[item: T, index: number]>;
            variant?: 'steps' | 'level' | 'arch';
        };
</script>

<script lang="ts" generics="T extends HeroPicture = HeroPicture">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    const defaultPictures: HeroPicture[] = [
        { title: 'The boathouse', caption: 'Sleeps two', href: '#' },
        { title: 'The lookout', caption: 'Sleeps four', href: '#' },
        { title: 'The sauna cabin', caption: 'Sleeps six', href: '#' },
    ];

    const shades = [10, 16, 7];

    let {
        ref = $bindable(null),
        eyebrow = 'Open from May to October',
        title = 'Three cabins by the water',
        description = 'Wood stoves, rowing boats and no neighbours in sight. Pick a cabin and stay for a weekend or a month.',
        primary = { label: 'Check dates', href: '#' },
        secondary = { label: 'How to get here', href: '#' },
        actions,
        pictures = defaultPictures as T[],
        media,
        variant = 'steps',
        class: className,
        ...restProps
    }: HeroTrioProps<T> = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-trio"
    data-variant={variant}
    {...restProps}
    class={cn(
        'group/trio mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28',
        className,
    )}
>
    <div class="mx-auto flex max-w-3xl flex-col items-center text-center">
        {#if eyebrow}
            <p
                class="mb-6 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
                {eyebrow}
            </p>
        {/if}

        <Heading as="h1" display class="mb-0">{title}</Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-8 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <ul
        role="list"
        class="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-16 sm:grid-cols-3 sm:gap-6"
    >
        {#each pictures.slice(0, 3) as picture, i (picture.title)}
            <li
                class="group/picture relative max-sm:first:col-span-2 sm:group-data-[variant=steps]/trio:even:mt-16"
            >
                <div
                    style:--intro-delay="{i * 120}ms"
                    class="aspect-[4/5] overflow-clip rounded-2xl bg-muted intro-wipe-up group-has-[a:focus-visible]/picture:ring-[3px] group-has-[a:focus-visible]/picture:ring-ring/50 group-data-[variant=arch]/trio:rounded-t-[50%_40%] max-sm:group-first/picture:aspect-[4/3] max-sm:group-first/picture:rounded-t-2xl! [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    <div
                        class="size-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-has-[a:hover]/picture:scale-105"
                    >
                        {#if media}
                            {@render media(picture, i)}
                        {:else if picture.image}
                            <img src={picture.image} alt="" />
                        {:else}
                            <div
                                aria-hidden="true"
                                style:--shade="{shades[i]}%"
                                class="size-full bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)]"
                            ></div>
                        {/if}
                    </div>
                </div>
                <p class="mt-3 font-medium">
                    {#if picture.href}
                        <a
                            href={picture.href}
                            class="outline-none after:absolute after:inset-0 hover:underline hover:underline-offset-4"
                        >
                            {picture.title}
                        </a>
                    {:else}
                        {picture.title}
                    {/if}
                </p>
                {#if picture.caption}
                    <p class="text-sm text-muted-foreground">
                        {picture.caption}
                    </p>
                {/if}
            </li>
        {/each}
    </ul>
</section>
