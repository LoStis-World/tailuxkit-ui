<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroReelLink = { label: string; href: string };

    export type HeroReelProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        words?: string[];
        description?: string;
        primary?: HeroReelLink;
        secondary?: HeroReelLink | null;
        actions?: Snippet;
        slides?: number;
        slide?: Snippet<[number]>;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'New: shared notebooks',
        title = 'From a quick note to a',
        words = ['plan', 'project', 'launch'],
        description = 'YourProject keeps every idea, list and draft in one place, and turns the good ones into work your team can ship.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'See how it works', href: '#' },
        actions,
        slides = 7,
        slide,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroReelProps = $props();

    const shades = [
        'bg-neutral-300',
        'bg-neutral-400',
        'bg-neutral-500',
        'bg-neutral-600',
    ];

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
    data-tlxk="hero-reel"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <div
        class="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h1" class="mb-0 text-balance">
            {title}
            <span class="sr-only">{words.at(-1)}</span>
            <span aria-hidden="true" class="relative inline-block align-top">
                {#each words as word, i (i)}
                    <span
                        data-tlxk="hero-reel-word"
                        style:--word-index={i}
                        class={cn(
                            'opacity-0 last:opacity-100',
                            i < words.length - 1 &&
                                'absolute inset-x-0 top-0 flex justify-center whitespace-nowrap',
                        )}
                    >
                        <span
                            class="rounded-[0.15em] bg-primary/15 px-[0.12em] text-primary"
                        >
                            {word}.
                        </span>
                    </span>
                {/each}
            </span>
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <div class="mt-10 flex flex-wrap justify-center gap-3">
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

    <div
        {@attach scrollFallback}
        aria-hidden="true"
        data-tlxk="hero-reel-band"
        class="view-progress pt-12 pb-16 mask-x-from-85% mask-x-to-100% [--spread:0] [--view-progress-range:cover_50%_cover_100%] supports-[animation-timeline:view()]:motion-safe:[--spread:var(--view-progress)]"
    >
        <div
            class="grid justify-items-center perspective-[1000px] [--card:10rem] [--step:calc(14deg*(1+var(--spread)*0.5))] sm:[--card:15rem] [--arc:calc((var(--card)+1.25rem)/0.2443)]"
        >
            {#each { length: slides }, i (i)}
                {const pos = $derived(i - (slides - 1) / 2)}
                <div
                    style:--pos={pos}
                    style:z-index={Math.round(Math.abs(pos))}
                    class="aspect-3/4 w-(--card) overflow-clip rounded-[calc(var(--radius)*2)] shadow-lg ring-1 ring-foreground/10 col-start-1 row-start-1 origin-[50%_50%_var(--arc)] translate-y-[calc(var(--spread)*-2rem)] rotate-y-[calc(var(--pos)*-1*var(--step))]"
                >
                    {#if slide}
                        {@render slide(i)}
                    {:else}
                        <div
                            class={cn(
                                'size-full',
                                shades[
                                    Math.round(Math.abs(pos)) % shades.length
                                ],
                            )}
                        ></div>
                    {/if}
                </div>
            {/each}
        </div>
    </div>
</section>
