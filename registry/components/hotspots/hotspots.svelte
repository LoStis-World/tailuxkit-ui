<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Hotspot = {
        x: number;
        y: number;
        label: string;
        side?: 'left' | 'right';
    };

    export type HotspotsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        points: Hotspot[];
        ratio?: string;
        label?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        points,
        ratio = '16 / 10',
        label = 'Highlights',
        children,
        class: className,
        ...restProps
    }: HotspotsProps = $props();
</script>

<figure
    bind:this={ref}
    data-tlxk="hotspots"
    {...restProps}
    class={cn('relative', className)}
>
    <div
        class="relative w-full"
        style:aspect-ratio="var(--hotspots-ratio, {ratio})"
    >
        {@render children()}
        {#each points as point, i (point.label)}
            <span
                aria-hidden="true"
                class="absolute grid size-6 -translate-1/2 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground shadow-sm ring-4 ring-primary/25 md:hidden"
                style:left="{point.x}%"
                style:top="{point.y}%"
            >
                {i + 1}
            </span>
        {/each}
    </div>
    <ol
        role="list"
        aria-label={label}
        class="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 md:contents"
    >
        {#each points as point, i (point.label)}
            <li
                data-side={point.side ?? (point.x < 50 ? 'left' : 'right')}
                class="group/spot flex items-center gap-3 text-sm md:absolute md:top-(--spot-y) md:-translate-y-1/2 md:gap-0 data-[side=left]:md:right-[calc(100%-var(--spot-x))] data-[side=left]:md:left-0 data-[side=right]:md:right-0 data-[side=right]:md:left-(--spot-x) data-[side=right]:md:flex-row-reverse"
                style:--spot-x="{point.x}%"
                style:--spot-y="{point.y}%"
            >
                <span
                    aria-hidden="true"
                    class="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground md:hidden"
                >
                    {i + 1}
                </span>
                <span
                    class="md:flex md:items-center md:gap-2 md:rounded-full md:border md:bg-background/80 md:px-3 md:py-1.5 md:whitespace-nowrap md:shadow-sm md:backdrop-blur-md"
                >
                    <span
                        aria-hidden="true"
                        class="hidden size-1.5 rounded-full bg-primary md:block"
                    ></span>
                    {point.label}
                </span>
                <span
                    aria-hidden="true"
                    class="hidden h-px min-w-6 flex-1 bg-foreground/30 md:block"
                ></span>
                <span
                    aria-hidden="true"
                    class="hidden size-3 shrink-0 rounded-full border-2 border-background bg-primary ring-4 ring-primary/25 group-data-[side=left]/spot:translate-x-1/2 group-data-[side=right]/spot:-translate-x-1/2 md:block"
                ></span>
            </li>
        {/each}
    </ol>
</figure>
