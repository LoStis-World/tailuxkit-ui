<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroMorphProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        words?: string[];
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { DotMorph } from '@/components/dot-morph';

    let {
        ref = $bindable(null),
        eyebrow = 'Night run club',
        title = 'Every Thursday at seven, from the harbor',
        description = 'Three routes, one start. Run the short loop or stay for the long one, and the kiosk keeps the coffee warm for everyone.',
        words = ['5 km', '10 km', '21 km'],
        primary = { label: 'Join on Thursday', href: '#' },
        secondary = { label: 'See the routes', href: '#' },
        actions,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroMorphProps = $props();

    let track = $state<HTMLElement | null>(null);
</script>

<section
    bind:this={ref}
    data-tlxk="hero-morph"
    {...restProps}
    class={cn('overflow-x-clip', className)}
>
    <div
        bind:this={track}
        style:--shapes={Math.max(1, words.length)}
        class="h-[calc(var(--shapes)*80svh+20svh)] motion-reduce:h-auto"
    >
        <div
            class="sticky top-0 mx-auto grid h-svh max-w-7xl grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] items-center gap-6 px-4 py-10 text-center motion-reduce:static motion-reduce:h-auto sm:px-6 sm:py-16"
        >
            {#if words.length}
                <DotMorph
                    shapes={words}
                    {track}
                    class="mx-auto h-full max-h-[60svh] min-h-40 w-full text-primary motion-reduce:aspect-[2/1] motion-reduce:h-auto"
                />
            {/if}
            <div class="mx-auto max-w-3xl">
                {#if eyebrow}
                    <p class="text-sm font-medium text-muted-foreground">
                        {eyebrow}
                    </p>
                {/if}
                <Heading as="h1" class="mt-3 mb-0 text-balance">
                    {title}
                </Heading>
                {#if description}
                    <p
                        class="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground"
                    >
                        {description}
                    </p>
                {/if}
                <div class="mt-8 flex flex-wrap justify-center gap-3">
                    {#if actions}
                        {@render actions()}
                    {:else}
                        <ActionButton size="lg" href={primary.href} {effect}>
                            {primary.label}
                        </ActionButton>
                        {#if secondary}
                            <Button
                                size="lg"
                                href={secondary.href}
                                variant="outline"
                            >
                                {secondary.label}
                            </Button>
                        {/if}
                    {/if}
                </div>
            </div>
        </div>
    </div>
</section>
