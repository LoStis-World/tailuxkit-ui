<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonScaleSide = { name: string; items: string[] };

    export type ComparisonScaleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        left?: ComparisonScaleSide;
        right?: ComparisonScaleSide;
        tilt?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Rent a cargo bike or buy a van',
        description = 'What each one leaves you with in an ordinary week in town.',
        left = {
            name: 'Cargo bike',
            items: ['Fresh air', 'Wet when it rains'],
        },
        right = {
            name: 'Van',
            items: [
                'Fuel',
                'Insurance',
                'Parking permit',
                'Tickets anyway',
                'Winter tyres',
            ],
        },
        tilt,
        class: className,
        ...restProps
    }: ComparisonScaleProps = $props();
</script>

{#snippet pan(side: ComparisonScaleSide, tone: string, position: string)}
    <div
        data-tlxk="comparison-scale-pan"
        class={cn(
            'relative flex w-[44cqw] flex-col justify-end pt-[clamp(6rem,20cqw,10rem)] before:absolute before:inset-x-[6%] before:top-0 before:bottom-3 before:[background:linear-gradient(to_top_right,transparent_calc(50%-1px),var(--foreground)_calc(50%-1px)_calc(50%+1px),transparent_calc(50%+1px))_right/50%_100%_no-repeat,linear-gradient(to_bottom_right,transparent_calc(50%-1px),var(--foreground)_calc(50%-1px)_calc(50%+1px),transparent_calc(50%+1px))_left/50%_100%_no-repeat]',
            position,
        )}
    >
        <ul
            role="list"
            class="relative mx-auto flex w-[82%] flex-col items-center gap-1"
        >
            {#each side.items as item (item)}
                <li
                    class={cn(
                        'w-full rounded-md px-2 py-2.5 text-center text-sm font-medium text-balance sm:w-4/5 sm:text-base sm:odd:-translate-x-2 sm:even:translate-x-2',
                        tone,
                    )}
                >
                    {item}
                </li>
            {/each}
        </ul>
        <div class="relative h-3 rounded-b-full bg-foreground"></div>
        <Heading
            as="h3"
            class="absolute inset-x-0 top-full mt-4 mb-0 text-center text-xl font-semibold sm:text-3xl"
        >
            {side.name}
        </Heading>
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comparison-scale"
    {...restProps}
    style:--tilt="{Math.max(
        -9,
        Math.min(9, tilt ?? (right.items.length - left.items.length) * 3),
    )}deg"
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-14 text-center">
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-balance text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <div class="@container">
        <div
            class="relative flex items-start justify-between pt-[calc(28cqw*sin(9deg)+0.75rem)] pb-[calc(28cqw*sin(9deg)+4.5rem)] [background:linear-gradient(var(--foreground)_0_0)_bottom/0.5rem_calc(100%-28cqw*sin(9deg))_no-repeat,linear-gradient(var(--foreground)_0_0)_bottom/9cqw_0.5rem_no-repeat] before:absolute before:top-[calc(28cqw*sin(9deg))] before:left-[22cqw] before:z-1 before:h-3 before:w-[56cqw] before:rotate-(--tilt) before:rounded-full before:bg-foreground after:absolute after:top-[calc(28cqw*sin(9deg)-0.5rem)] after:left-1/2 after:z-1 after:size-7 after:-translate-x-1/2 after:rounded-full after:border-4 after:border-background after:bg-primary"
        >
            {@render pan(
                left,
                'bg-primary text-primary-foreground',
                'top-[calc(28cqw*sin(var(--tilt))*-1-0.375rem)]',
            )}
            {@render pan(
                right,
                'bg-secondary text-secondary-foreground',
                'top-[calc(28cqw*sin(var(--tilt))-0.375rem)]',
            )}
        </div>
    </div>
</section>
