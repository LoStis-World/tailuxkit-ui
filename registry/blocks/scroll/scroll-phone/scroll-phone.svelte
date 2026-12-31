<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollPhoneItem = {
        title: string;
        caption?: string;
        image?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
        'view-track relative motion-safe:h-[calc(100dvh+var(--n)*80dvh)]',
        className,
    )}
>
    <Heading as="h2" class="sr-only">{before} {after}</Heading>
    <div
        class="grid place-content-center place-items-center gap-6 overflow-clip px-4 py-8 sm:px-6 md:py-16 md:grid-cols-[1fr_auto_1fr] md:gap-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-dvh"
    >
        <p
            aria-hidden="true"
            class="font-heading text-[clamp(2.5rem,1rem+6vw,7.5rem)]/none font-semibold tracking-tighter md:justify-self-end md:view-steps [--view-steps:view-move] [--move-from:0_0] [--move-to:-2rem_0]"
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
                        class="relative isolate flex size-full flex-col justify-end overflow-clip p-[7cqw] pb-[10cqw] after:absolute after:inset-x-0 after:bottom-0 after:-z-10 after:h-1/2 after:bg-linear-to-t after:from-black/70 after:to-transparent motion-safe:col-start-1 motion-safe:row-start-1 view-steps [--view-steps:view-clip] [--view-from:calc((var(--i)-0.75)/max(1,var(--n)-1))] [--view-to:calc((var(--i)-0.25)/max(1,var(--n)-1))] [--clip-from:inset(100%_0_0_0)] [--clip-to:inset(0_0_0_0)] motion-reduce:h-full motion-reduce:shrink-0 motion-reduce:snap-start"
                    >
                        {#if item.image}
                            <Picture
                                box={0.48}
                                sizes={(zoom) =>
                                    `(min-width: 64rem) ${zoom * 21}vw, (min-width: 48rem) ${zoom * 36}vw, ${zoom * 58}vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="absolute inset-0 -z-10 size-full object-cover view-steps [--view-steps:view-scale] [--scale-from:1.2] [--scale-to:1]"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'absolute inset-0 -z-10 view-steps [--view-steps:view-scale] [--scale-from:1.2] [--scale-to:1]',
                                    tones[i % tones.length],
                                )}
                            ></div>
                        {/if}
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
            class="font-heading text-[clamp(2.5rem,1rem+6vw,7.5rem)]/none font-semibold tracking-tighter text-muted-foreground md:justify-self-start md:view-steps [--view-steps:view-move] [--move-from:0_0] [--move-to:2rem_0]"
        >
            {after}
        </p>
    </div>
</section>
