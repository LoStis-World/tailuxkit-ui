<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollCurveProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        heroEyebrow?: string;
        heroTitle?: string;
        eyebrow?: string;
        statement?: string;
        description?: string;
        glow?: boolean;
        media?: Snippet;
        children?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        heroEyebrow = 'Studio for websites',
        heroTitle = 'Your website, as calm as a library.',
        eyebrow = 'How we work',
        statement = 'Software does the heavy lifting. The judgement stays ours, from the first sketch to the last line of copy.',
        description = 'We build your site like a tailored suit: measured, fitted and adjusted with you, not for you.',
        glow = false,
        media,
        children,
        class: className,
        ...restProps
    }: ScrollCurveProps = $props();

    const words = $derived(
        statement.trim() ? statement.trim().split(/\s+/) : [],
    );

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
    data-tlxk="scroll-curve"
    data-glow={glow || undefined}
    {...restProps}
    class={cn('group/curve relative isolate overflow-x-clip', className)}
>
    <div
        class="sticky top-0 -z-10 h-dvh overflow-clip motion-reduce:static motion-reduce:h-[70dvh]"
    >
        {#if media}
            {@render media()}
        {:else}
            <div
                aria-hidden="true"
                class="absolute inset-0 bg-[oklch(0.3_0_0)]"
            ></div>
        {/if}
        <div
            class="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/55 via-black/10 to-transparent px-4 pb-[calc(min(14rem,22vw)+3rem)] text-white sm:px-6"
        >
            <div class="mx-auto w-full max-w-6xl">
                {#if heroEyebrow}
                    <p class="mb-4 text-sm font-medium text-white/80">
                        {heroEyebrow}
                    </p>
                {/if}
                <p
                    class="max-w-3xl font-heading text-[clamp(2.25rem,1.2rem+4.5vw,5rem)]/[1.05] font-semibold tracking-tight text-balance"
                >
                    {heroTitle}
                </p>
            </div>
        </div>
    </div>

    <div
        class={cn(
            'view-progress relative bg-background text-foreground [--view-progress-range:cover_0%_cover_45%] before:absolute before:inset-x-[-20%] before:bottom-[calc(100%-1px)] before:h-[calc((1-var(--view-progress))*min(14rem,22vw))] before:rounded-[50%_50%_0_0/100%_100%_0_0] before:bg-background',
            'group-data-glow/curve:after:absolute group-data-glow/curve:after:inset-x-[-10%] group-data-glow/curve:after:bottom-full group-data-glow/curve:after:-z-1 group-data-glow/curve:after:h-[calc(min(14rem,22vw)+2.5rem)] group-data-glow/curve:after:origin-bottom group-data-glow/curve:after:[scale:1_calc(1-var(--view-progress))] group-data-glow/curve:after:rounded-[50%_50%_0_0/100%_100%_0_0] group-data-glow/curve:after:bg-(--curve-glow,var(--primary)) group-data-glow/curve:after:blur-2xl',
            !children && 'px-4 pt-24 pb-32 sm:px-6 sm:pt-32',
        )}
    >
        {#if children}
            {@render children()}
        {:else}
            <div class="mx-auto w-full max-w-3xl">
                {#if eyebrow}
                    <p class="mb-6 text-sm font-medium text-primary">
                        {eyebrow}
                    </p>
                {/if}
                {#if words.length > 0}
                    <Heading
                        as="h2"
                        class="view-progress mb-0 text-[clamp(1.75rem,1.1rem+2.6vw,3.25rem)]/[1.15] text-pretty [--view-progress-range:cover_0%_cover_36%]"
                    >
                        {#each words as word, i (i)}<span
                                class="[--lit:clamp(0,calc((var(--view-progress)*1.2-var(--at))/0.2),1)] [color:color-mix(in_oklab,currentColor_calc(var(--lit)*100%),color-mix(in_oklab,currentColor_50%,transparent))]"
                                style:--at={words.length > 1
                                    ? i / (words.length - 1)
                                    : 0}
                            >
                                {word}{i < words.length - 1 ? ' ' : ''}
                            </span>{/each}
                    </Heading>
                {/if}
                {#if description}
                    <p
                        class="mt-8 max-w-2xl text-lg text-pretty text-muted-foreground"
                    >
                        {description}
                    </p>
                {/if}
            </div>
        {/if}
    </div>
</section>
