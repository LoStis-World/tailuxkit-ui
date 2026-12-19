<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollCreditsItem = {
        role: string;
        name?: string;
    };

    export type ScrollCreditsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        name?: string;
        image?: string;
        alt?: string;
        credits?: ScrollCreditsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The crew',
        title = 'Every frame, one person.',
        description = 'No agency, no hand-offs. The person you write to is the person who films, cuts and delivers.',
        name = 'Mira Holt',
        image,
        alt,
        credits = [
            { role: 'Director' },
            { role: 'Camera' },
            { role: 'Lighting' },
            { role: 'Sound' },
            { role: 'Editor' },
            { role: 'Color' },
            { role: 'Motion & titles' },
            { role: 'Music supervisor' },
            { role: 'Producer' },
            { role: 'Coffee' },
        ],
        class: className,
        ...restProps
    }: ScrollCreditsProps = $props();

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
    data-tlxk="scroll-credits"
    {...restProps}
    class={cn(
        'view-progress relative [--view-progress-range:contain_0%_contain_100%] motion-safe:h-[250dvh]',
        className,
    )}
>
    <div
        class="mx-auto grid max-w-6xl content-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-16 motion-safe:sticky motion-safe:top-0 motion-safe:h-dvh"
    >
        <div class="flex flex-col gap-6 md:gap-10">
            <div>
                {#if eyebrow}
                    <p class="mb-4 text-sm font-medium text-primary">
                        {eyebrow}
                    </p>
                {/if}
                <Heading
                    as="h2"
                    class="mb-0 text-[clamp(2rem,1.2rem+3vw,3.5rem)]/[1.05] text-balance"
                >
                    {title}
                </Heading>
                {#if description}
                    <p
                        class="mt-4 max-w-md text-lg text-pretty text-muted-foreground max-md:hidden"
                    >
                        {description}
                    </p>
                {/if}
            </div>

            <figure class="relative flex items-end gap-4 md:gap-6">
                <div
                    class="aspect-4/5 w-24 shrink-0 overflow-clip rounded-[calc(var(--radius)*1.5)] sm:w-32 md:w-44"
                >
                    {#if image}
                        <img
                            src={image}
                            alt={alt ?? ''}
                            loading="lazy"
                            class="size-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class="size-full bg-[oklch(0.3_0_0)]"
                        ></div>
                    {/if}
                </div>
                <figcaption class="pb-1">
                    <span
                        aria-hidden="true"
                        class="block text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]/[1.1] font-semibold tracking-[-0.02em]"
                    >
                        {name}
                    </span>
                    <span class="mt-3 block text-sm text-muted-foreground">
                        <span class="sr-only">{name}, </span>on every credit
                    </span>
                </figcaption>
            </figure>
        </div>

        <div
            class="motion-safe:h-[42dvh] motion-safe:overflow-clip motion-safe:[mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)] md:motion-safe:h-[70dvh]"
        >
            <dl
                class="flex flex-col gap-6 text-center motion-safe:pt-[25dvh] motion-safe:[translate:0_calc(var(--view-progress)*(21dvh-100%))] md:motion-safe:pt-[42dvh] md:motion-safe:[translate:0_calc(var(--view-progress)*(35dvh-100%))]"
            >
                {#each credits as credit, i (i)}
                    <div>
                        <dt
                            class="text-xs font-medium tracking-widest text-muted-foreground uppercase"
                        >
                            {credit.role}
                        </dt>
                        <dd
                            class="mt-1 font-heading text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-semibold"
                        >
                            {credit.name ?? name}
                        </dd>
                    </div>
                {/each}
            </dl>
        </div>
    </div>
</section>
