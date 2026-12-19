<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollTiltProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { ParallaxDepth } from '@/components/parallax';

    let {
        ref = $bindable(null),
        eyebrow = 'Crew board',
        title = 'The whole week tips into view',
        description = 'Every job, every crew and every delivery on one screen, from the first tile order to the final walk-through.',
        media,
        class: className,
        ...restProps
    }: ScrollTiltProps = $props();

    const columns = [
        {
            title: 'Planned',
            jobs: [
                ['Kitchen refit', 'Halden St 4', 'Mon'],
                ['Roof check', 'Pine Rd 8', 'Wed'],
                ['Deck repair', 'Lake Rd 15', 'Fri'],
            ],
        },
        {
            title: 'On site',
            jobs: [
                ['Bathroom tiles', 'Ostra 12', 'Day 3 of 5'],
                ['Floor sanding', 'Marlow 3', 'Day 1 of 2'],
                ['Rewiring', 'Halden St 9', 'Day 2 of 4'],
            ],
        },
        {
            title: 'Done',
            jobs: [
                ['Window seals', 'Birch Ln 21', 'Signed off'],
                ['Hallway paint', 'Ostra 7', 'Signed off'],
                ['Gutter clean', 'Pine Rd 2', 'Signed off'],
            ],
        },
    ];
</script>

<ParallaxDepth
    as="section"
    bind:ref
    data-tlxk="scroll-tilt"
    {...restProps}
    class={cn('px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="mx-auto max-w-5xl perspective-[1000px] [--tilt:clamp(0,1-var(--parallax-progress)*2.2,1)] motion-reduce:[--tilt:0]"
    >
        <div
            data-tlxk="scroll-tilt-intro"
            class="mx-auto max-w-2xl text-center [translate:0_calc(var(--tilt)*4rem)]"
        >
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

        <div
            data-tlxk="scroll-tilt-frame"
            class="mt-12 rounded-[calc(var(--radius)*4)] border-4 border-neutral-700 bg-neutral-900 p-2 shadow-2xl [transform:rotateX(calc(var(--tilt)*24deg))_scale(calc(1-var(--tilt)*0.1))] sm:p-3"
        >
            <div
                data-tlxk="scroll-tilt-screen"
                class="relative aspect-4/5 overflow-hidden rounded-[calc(var(--radius)*3)] bg-background sm:aspect-16/10"
            >
                {#if media}
                    {@render media()}
                {:else}
                    <div
                        aria-hidden="true"
                        class="absolute inset-0 flex flex-col gap-4 bg-muted/40 p-4 text-foreground sm:p-6"
                    >
                        <div class="flex items-center justify-between gap-4">
                            <p class="font-semibold">This week</p>
                            <div class="flex -space-x-1.5">
                                {#each ['bg-neutral-300', 'bg-neutral-400', 'bg-neutral-500'] as tone (tone)}
                                    <span
                                        class={cn(
                                            'size-6 rounded-full ring-2 ring-background',
                                            tone,
                                        )}
                                    ></span>
                                {/each}
                            </div>
                        </div>
                        <div class="grid flex-1 gap-3 sm:grid-cols-3 sm:gap-4">
                            {#each columns as column (column.title)}
                                <div
                                    class="flex flex-col gap-2 rounded-xl bg-background/70 p-3"
                                >
                                    <p
                                        class="text-xs font-medium text-muted-foreground"
                                    >
                                        {column.title}
                                    </p>
                                    {#each column.jobs as [job, address, when] (job)}
                                        <div
                                            class="rounded-lg bg-card p-3 text-sm shadow-sm"
                                        >
                                            <p class="font-medium">{job}</p>
                                            <p
                                                class="mt-0.5 text-xs text-muted-foreground"
                                            >
                                                {address} · {when}
                                            </p>
                                        </div>
                                    {/each}
                                </div>
                            {/each}
                        </div>
                    </div>
                {/if}
            </div>
        </div>
    </div>
</ParallaxDepth>
