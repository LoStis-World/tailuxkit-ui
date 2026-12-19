<script lang="ts" module>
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
        image?: string;
        alt?: string;
        actions?: Snippet;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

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
        'view-progress [--view-progress:0] [--view-progress-range:cover_50%_cover_80%]',
        className,
    )}
>
    <div
        class="relative isolate grid h-[max(32rem,min(100dvh,56rem))] items-end overflow-clip bg-foreground text-white [clip-path:inset(calc(var(--view-progress)*clamp(0.75rem,3vw,2.5rem))_round_calc(var(--view-progress)*2rem))]"
    >
        <div
            class="absolute inset-0 -z-10 [scale:calc(1.08-0.08*var(--view-progress))] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <img
                    src={image}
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
            aria-hidden="true"
            class="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/35 to-black/10"
        ></div>

        <div
            class="mx-auto w-full max-w-6xl px-6 pt-24 pb-14 sm:px-12 sm:pb-20"
        >
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-white/85">
                    {eyebrow}
                </p>
            {/if}

            <Heading as="h1" display class="mb-0 max-w-4xl text-white">
                {title}
            </Heading>

            {#if description}
                <p class="mt-6 max-w-xl text-lg text-pretty text-white/85">
                    {description}
                </p>
            {/if}

            <div class="mt-10 flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <Button href={primary.href} size="lg">
                        {primary.label}
                    </Button>
                    {#if secondary}
                        <Button
                            href={secondary.href}
                            size="lg"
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
