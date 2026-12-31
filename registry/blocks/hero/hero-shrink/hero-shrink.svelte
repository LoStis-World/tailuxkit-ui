<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroShrinkLink = { label: string; href: string };

    export type HeroShrinkProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroShrinkLink;
        secondary?: HeroShrinkLink | null;
        image?: PictureSource;
        alt?: string;
        actions?: Snippet;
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

    let {
        ref = $bindable(null),
        eyebrow = 'Spring collection',
        title = 'Furniture made to be handed down',
        description = 'Solid oak and walnut pieces, built in our workshop and finished by hand.',
        primary = { label: 'Shop the collection', href: '#' },
        secondary = { label: 'Visit the workshop', href: '#' },
        image,
        alt = '',
        actions,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroShrinkProps = $props();

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="hero-shrink"
    {...restProps}
    class={cn(
        'view-track [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.5] [--view-progress:0] [--view-to:0.8]',
        className,
    )}
>
    <div
        class="relative isolate grid h-[max(32rem,min(100dvh,56rem))] items-end overflow-clip bg-foreground text-white view-steps [--clip-from:inset(0_round_0)] [--clip-to:inset(clamp(0.75rem,3vw,2.5rem)_round_calc(var(--radius)*3))] [--view-steps:view-clip] [clip-path:var(--clip-from)] after:absolute after:inset-0 after:-z-10 after:bg-linear-to-t after:from-black/80 after:via-black/35 after:to-black/10"
    >
        <div
            class="absolute inset-0 -z-10 view-steps [--scale-from:1.08] [--scale-to:1] [--view-steps:view-scale] scale-(--scale-from) [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    sizes={(_, ratio) => `max(100vw, ${ratio * 100}vh)`}
                    {alt}
                    fetchpriority="high"
                    class="size-full object-cover"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="size-full bg-[oklch(0.3_0_0)]"
                ></div>
            {/if}
        </div>

        <div
            class="mx-auto w-full max-w-7xl px-6 pt-24 pb-14 sm:px-12 sm:pb-20"
        >
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-white/85">
                    {eyebrow}
                </p>
            {/if}

            <Heading
                display
                as="h1"
                class="mb-0 max-w-5xl text-balance text-white"
            >
                {title}
            </Heading>

            {#if description}
                <p class="mt-6 max-w-xl text-pretty text-white/85">
                    {description}
                </p>
            {/if}

            <div class="mt-10 flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <ActionButton
                        size="lg"
                        href={primary.href}
                        {effect}
                        class="[--action-fill-text:var(--foreground)] [--action-fill:var(--background)]"
                    >
                        {primary.label}
                    </ActionButton>
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="secondary"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>
    </div>
</section>
