<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroParticlesProps = WithElementRef<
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
    import { Heading } from '@/components/heading';
    import { ParticleText } from '@/components/particle-text';

    let {
        ref = $bindable(null),
        eyebrow = 'Open sound archive',
        title = 'Murmur',
        description = 'Bird calls recorded by volunteers on their way to work. Free to use in films, games and lessons.',
        primary = { label: 'Listen to the archive', href: '#' },
        secondary = { label: 'Send a recording', href: '#' },
        actions,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroParticlesProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-particles"
    {...restProps}
    class={cn(
        'overflow-x-clip px-4 pt-20 pb-20 text-center sm:px-6 sm:pt-28 sm:pb-28',
        className,
    )}
>
    <div class="@container mx-auto max-w-7xl">
        {#if eyebrow}
            <p class="text-sm font-medium text-muted-foreground">{eyebrow}</p>
        {/if}

        <Heading
            as="h1"
            style="--chars: {Math.max(
                ...title.split(/\s+/).map((word) => word.length),
                4,
            )}"
            class="my-8 text-[length:min(calc(100cqi/(var(--chars)*var(--kit-fit,0.62))),18rem)] leading-[0.95] font-bold tracking-tighter text-balance sm:my-10"
        >
            <ParticleText text={title} />
        </Heading>

        {#if description}
            <p class="mx-auto max-w-xl text-pretty text-muted-foreground">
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
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
