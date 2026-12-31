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
                'Pick the rooms, add the hours, press send. Crewline fills in your details, the materials and the signing link.',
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
        'mx-auto max-w-6xl overflow-x-clip px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mx-auto max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ol role="list" class="mt-14 flex flex-col gap-8 sm:mt-20 sm:gap-12">
        {#each items as item (item.title)}
            <li
                class="group/row view-track grid [--view-edge:cover] [--view-from:0.05] [--view-to:0.42] gap-1 [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--slide:3rem] md:[--slide:9rem] md:even:[--slide:-9rem] md:grid-cols-2"
            >
                <div
                    class="flex flex-col justify-end rounded-[calc(var(--radius)*2.5)] bg-muted p-6 view-steps [--move-from:calc(var(--slide)*-1)_0] [--move-to:0_0] [--view-steps:view-fade,view-move] sm:p-10 md:min-h-104"
                >
                    <Heading as="h3" class="mb-0">{item.title}</Heading>
                    <p class="mt-3 max-w-md text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
                <div
                    class="grid min-h-0 aspect-4/3 overflow-clip rounded-[calc(var(--radius)*2.5)] view-steps [--move-from:var(--slide)_0] [--move-to:0_0] [--view-steps:view-fade,view-move] md:aspect-auto md:group-even/row:-order-1 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if item.media}
                        {@render item.media()}
                    {:else}
                        <div aria-hidden="true" class="bg-foreground/15"></div>
                    {/if}
                </div>
            </li>
        {/each}
    </ol>
</section>
