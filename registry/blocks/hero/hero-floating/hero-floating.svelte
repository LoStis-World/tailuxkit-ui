<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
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
        image?: PictureSource;
        imageAlt?: string;
        media?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const spots = [
        'left-0 top-[24%] -translate-x-[45%] -rotate-4 starting:translate-x-[20%]',
        'right-0 top-[48%] translate-x-[50%] rotate-3 starting:-translate-x-[20%]',
        'left-0 bottom-[10%] -translate-x-[35%] rotate-2 starting:translate-x-[20%]',
        'right-0 top-[10%] translate-x-[40%] -rotate-3 starting:-translate-x-[20%]',
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Physiotherapy in the city center',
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
        effect = 'none',
        class: className,
        ...restProps
    }: HeroFloatingProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-floating"
    {...restProps}
    class={cn(
        'overflow-clip px-4 py-20 text-center sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mx-auto flex max-w-5xl flex-col items-center">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if primary || secondary}
            <div class="mt-10 flex flex-wrap justify-center gap-3">
                {#if primary}
                    <ActionButton size="lg" href={primary.href} {effect}>
                        {primary.label}
                    </ActionButton>
                {/if}
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            </div>
        {/if}
    </div>

    <div class="relative mx-auto mt-16 w-[min(34rem,62vw)]">
        <div
            class="aspect-4/5 overflow-clip rounded-t-[50%_40%] rounded-b-[calc(var(--radius)*3)] bg-muted transition-[clip-path] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0)] motion-reduce:transition-none starting:[clip-path:inset(70%_0_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    box={4 / 5}
                    sizes={(zoom) => `min(${zoom * 34}rem, ${zoom * 62}vw)`}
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
                        style:transition-delay="{350 + i * 110}ms"
                        class={cn(
                            'absolute flex flex-col items-start rounded-[calc(var(--radius)*2)] border bg-card px-4 py-3 text-left text-card-foreground shadow-lg transition-[opacity,rotate,translate] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 motion-reduce:transition-none sm:px-6 sm:py-5 starting:opacity-0',
                            spots[i],
                        )}
                    >
                        <span
                            class="font-heading text-xl font-semibold tracking-tight whitespace-nowrap sm:text-3xl"
                        >
                            {chip.value}
                        </span>
                        <span
                            class="text-sm whitespace-nowrap text-muted-foreground sm:text-base"
                        >
                            {chip.label}
                        </span>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
</section>
