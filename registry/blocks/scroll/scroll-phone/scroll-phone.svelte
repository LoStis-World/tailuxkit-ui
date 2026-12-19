<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollPhoneItem = {
        title: string;
        caption?: string;
        image?: string;
        alt?: string;
    };

    export type ScrollPhoneProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        before?: string;
        after?: string;
        items?: ScrollPhoneItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { PhoneMockup } from '@/components/phone-mockup';

    let {
        ref = $bindable(null),
        before = 'Made',
        after = 'vertical',
        items = [
            { title: 'Morning swim', caption: 'Reel for a sauna brand, 0:24' },
            { title: 'Night market', caption: 'Food guide, 0:41' },
            { title: 'First ascent', caption: 'Outdoor gear launch, 0:18' },
            { title: 'Studio visit', caption: 'Ceramics shop, 0:33' },
        ],
        class: className,
        ...restProps
    }: ScrollPhoneProps = $props();

    const tones = [
        'bg-[oklch(0.3_0_0)]',
        'bg-[oklch(0.24_0_0)]',
        'bg-[oklch(0.36_0_0)]',
        'bg-[oklch(0.27_0_0)]',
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
    {@attach scrollFallback}
    data-tlxk="scroll-phone"
    style:--n={items.length}
    {...restProps}
    class={cn(
        'view-progress relative [--t:calc(var(--view-progress)*(var(--n)_-_1))] [--view-progress-range:contain_0%_contain_100%] motion-safe:h-[calc(100dvh+var(--n)*80dvh)]',
        className,
    )}
>
    <Heading as="h2" class="sr-only">{before} {after}</Heading>
    <div
        class="grid place-content-center place-items-center gap-6 overflow-clip px-4 py-8 sm:px-6 md:py-16 md:grid-cols-[1fr_auto_1fr] md:gap-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-dvh"
    >
        <p
            aria-hidden="true"
            class="font-heading text-[clamp(2.5rem,1rem+6vw,7.5rem)]/none font-semibold tracking-tighter md:justify-self-end motion-safe:md:translate-x-[calc(var(--view-progress)*-2rem)]"
        >
            {before}
        </p>

        <PhoneMockup
            scroll={false}
            class="aspect-6/13 h-[min(60dvh,39rem)] w-auto"
            screenClass="bg-black text-white"
        >
            <ol
                role="list"
                class="grid size-full motion-reduce:flex motion-reduce:flex-col motion-reduce:snap-y motion-reduce:snap-mandatory motion-reduce:overflow-y-auto motion-reduce:[scrollbar-width:none]"
            >
                {#each items as item, i (item.title)}
                    <li
                        style:--i={i}
                        class="relative isolate flex size-full flex-col justify-end overflow-clip p-[7cqw] pb-[10cqw] motion-safe:[grid-area:1/1] motion-safe:[--show:clamp(0,(var(--t)-var(--i)+0.75)*2,1)] motion-safe:[clip-path:inset(calc((1-var(--show))*100%)_0_0_0)] motion-reduce:h-full motion-reduce:shrink-0 motion-reduce:snap-start"
                    >
                        {#if item.image}
                            <img
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="absolute inset-0 -z-10 size-full object-cover motion-safe:[scale:calc(1.2-0.2*var(--show))]"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'absolute inset-0 -z-10 motion-safe:[scale:calc(1.2-0.2*var(--show))]',
                                    tones[i % tones.length],
                                )}
                            ></div>
                        {/if}
                        <div
                            aria-hidden="true"
                            class="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-black/70 to-transparent"
                        ></div>
                        <p class="text-[6cqw]/tight font-semibold">
                            {item.title}
                        </p>
                        {#if item.caption}
                            <p class="mt-[1.5cqw] text-[4cqw] text-white/80">
                                {item.caption}
                            </p>
                        {/if}
                    </li>
                {/each}
            </ol>
        </PhoneMockup>

        <p
            aria-hidden="true"
            class="font-heading text-[clamp(2.5rem,1rem+6vw,7.5rem)]/none font-semibold tracking-tighter text-muted-foreground md:justify-self-start motion-safe:md:translate-x-[calc(var(--view-progress)*2rem)]"
        >
            {after}
        </p>
    </div>
</section>
