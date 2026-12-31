<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroContourProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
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
    import { ContourText } from '@/components/contour-text';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Guided hikes, May to October',
        title = 'Above the tree line',
        description = 'Small groups, one guide, and a hut with a warm kitchen every evening. Pick a route and we carry the food.',
        primary = { label: 'See the routes', href: '#' },
        secondary = { label: 'Ask a guide', href: '#' },
        actions,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroContourProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-contour"
    {...restProps}
    class={cn('overflow-x-clip pb-16 sm:pb-20', className)}
>
    <Heading
        as="h1"
        class="mb-0 text-center text-[clamp(3rem,1rem+8vw,8.5rem)]/[0.95] font-bold tracking-tighter text-balance"
    >
        <ContourText text={title} class="px-4 py-[max(1.7em,9rem)] sm:px-6" />
    </Heading>
    <div
        class="mx-auto grid max-w-7xl gap-x-12 gap-y-8 px-4 sm:px-6 md:grid-cols-[1fr_auto] md:items-end"
    >
        <div class="max-w-xl">
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            {#if description}
                <p class="text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        <div class="flex flex-wrap gap-3">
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
</section>
