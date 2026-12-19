<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type SlideInItem = {
        title: string;
        description: string;
        media?: Snippet;
    };

    export type ScrollSlideInProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: SlideInItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultItems: SlideInItem[] = [
        {
            title: 'A quote in under a minute',
            description:
                'Pick the rooms, add the hours, press send. YourProject fills in your details, the materials and the signing link.',
        },
        {
            title: 'Updates that go out on their own',
            description:
                'A short note to the customer when the crew arrives and when it leaves. You choose the wording once.',
        },
        {
            title: 'See every job move',
            description:
                'Each job moves from planned to done as the crew taps in. No more calls to ask how far they got.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'From quote to finished job',
        description,
        items = defaultItems,
        class: className,
        ...restProps
    }: ScrollSlideInProps = $props();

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
    data-tlxk="scroll-slide-in"
    {...restProps}
    class={cn(
        'mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="mx-auto max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ol class="mt-16 flex flex-col gap-16 sm:mt-24 sm:gap-24">
        {#each items as item, i (item.title)}
            <li
                class="group/row view-progress grid items-center gap-8 [--slide:4rem] [--view-progress-range:cover_0%_cover_40%] even:[--slide:-4rem] md:grid-cols-2 md:gap-16"
            >
                <div
                    class="[opacity:var(--view-progress)] [translate:calc((1-var(--view-progress))*var(--slide)*-1)_0]"
                >
                    <p class="text-sm text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                    </p>
                    <Heading as="h3" class="mt-2 mb-0">{item.title}</Heading>
                    <p class="mt-3 text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
                <div
                    class="[opacity:var(--view-progress)] [translate:calc((1-var(--view-progress))*var(--slide))_0] md:group-even/row:-order-1"
                >
                    {#if item.media}
                        {@render item.media()}
                    {:else}
                        <div
                            aria-hidden="true"
                            class="flex aspect-4/3 flex-col justify-end gap-3 rounded-3xl border bg-card p-6"
                        >
                            <div
                                class="h-3 w-2/3 rounded-full bg-foreground/15"
                            ></div>
                            <div
                                class="h-2.5 w-full rounded-full bg-foreground/8"
                            ></div>
                            <div
                                class="h-2.5 w-5/6 rounded-full bg-foreground/8"
                            ></div>
                            <div
                                class="mt-3 h-9 w-28 rounded-full bg-primary"
                            ></div>
                        </div>
                    {/if}
                </div>
            </li>
        {/each}
    </ol>
</section>
