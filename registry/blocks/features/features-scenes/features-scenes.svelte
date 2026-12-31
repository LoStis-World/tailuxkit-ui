<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesScenesScene =
        'calendar' | 'reminder' | 'payment' | 'sync' | 'chart';

    export type FeaturesScenesItem = {
        scene: FeaturesScenesScene;
        title: string;
        description: string;
    };

    export type FeaturesScenesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FeaturesScenesItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'Less admin between appointments',
        description = 'The busywork of a booking happens on its own, so the front desk can look after the people in the room.',
        items = [
            {
                scene: 'calendar',
                title: 'A week you can read in a second',
                description:
                    'Bookings, breaks and blocked time in one view, color coded by staff member.',
            },
            {
                scene: 'reminder',
                title: 'Reminders that send themselves',
                description: 'A text the day before, with a link to move it.',
            },
            {
                scene: 'payment',
                title: 'Deposits at booking',
                description: 'Cards and wallets, paid before they arrive.',
            },
            {
                scene: 'sync',
                title: 'Synced both ways',
                description: 'Changes in Google or Outlook show up here.',
            },
            {
                scene: 'chart',
                title: 'Know your busy hours',
                description:
                    'A plain report of the days and times that fill first.',
            },
        ],
        class: className,
        ...restProps
    }: FeaturesScenesProps = $props();

    const bar = 'rounded-full bg-muted-foreground/25';
</script>

{#snippet scene(kind: FeaturesScenesScene)}
    {#if kind === 'calendar'}
        <div class="grid h-full grid-cols-5 gap-2">
            {#each [0, 1, 2, 3, 4] as day (day)}
                <div class="flex flex-col gap-2">
                    <span class={cn(bar, 'h-2 w-1/2')}></span>
                    <span
                        class="h-[30%] rounded-md bg-primary/15 transition-[height] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:h-[38%] motion-reduce:transition-none"
                        style="margin-top: {(day * 17) % 40}%"
                    ></span>
                    <span
                        class={cn(
                            'h-[22%] rounded-md',
                            day === 2 ? 'bg-primary' : 'bg-muted-foreground/15',
                        )}
                    ></span>
                </div>
            {/each}
        </div>
    {:else if kind === 'reminder'}
        <div class="flex h-full flex-col justify-center gap-2.5">
            <div
                class="w-4/5 rounded-2xl rounded-bl-sm bg-muted-foreground/15 p-3"
            >
                <span class={cn(bar, 'block h-2 w-full')}></span>
                <span class={cn(bar, 'mt-2 block h-2 w-2/3')}></span>
            </div>
            <div
                class="ml-auto w-1/2 translate-y-1 rounded-2xl rounded-br-sm bg-primary p-3 opacity-80 transition duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:translate-y-0 group-hover/tile:opacity-100 motion-reduce:transition-none"
            >
                <span
                    class="block h-2 w-full rounded-full bg-primary-foreground/60"
                ></span>
            </div>
        </div>
    {:else if kind === 'payment'}
        <div class="grid h-full place-items-center">
            <div
                class="relative aspect-[1.6] h-[88%] rotate-[-6deg] rounded-xl bg-foreground p-3 shadow-lg transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:rotate-0 motion-reduce:transition-none"
            >
                <span class="block size-5 rounded bg-background/30"></span>
                <span
                    class="absolute right-3 bottom-3 left-3 h-2 rounded-full bg-background/25"
                ></span>
            </div>
        </div>
    {:else if kind === 'sync'}
        <div class="flex h-full items-center justify-center gap-3">
            <span
                class="grid size-12 place-items-center rounded-2xl border bg-background"
            >
                <span class="size-5 rounded-md bg-muted-foreground/30"></span>
            </span>
            <span
                class="flex gap-1 transition-[gap] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:gap-2 motion-reduce:transition-none"
            >
                {#each [0, 1, 2] as dot (dot)}
                    <span class="size-1.5 rounded-full bg-primary"></span>
                {/each}
            </span>
            <span
                class="grid size-12 place-items-center rounded-2xl bg-primary"
            >
                <span class="size-5 rounded-md bg-primary-foreground/60"></span>
            </span>
        </div>
    {:else}
        <div class="flex h-full items-end gap-2">
            {#each [35, 55, 80, 60, 95, 45, 30] as height, i (i)}
                <span
                    class={cn(
                        'flex-1 origin-bottom rounded-t-md transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:scale-y-105 motion-reduce:transition-none',
                        height > 75 ? 'bg-primary' : 'bg-muted-foreground/20',
                    )}
                    style="height: {height}%"
                ></span>
            {/each}
        </div>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-scenes"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-4xl sm:mb-16">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <ul role="list" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {#each items as item (item.title)}
            <li
                data-tlxk="features-scenes-item"
                class="group/tile flex flex-col overflow-clip rounded-[calc(var(--radius)*3)] border bg-card text-card-foreground lg:col-span-2 lg:first:col-span-4"
            >
                <div
                    aria-hidden="true"
                    class="h-56 overflow-clip bg-foreground/5 p-6 sm:p-8"
                >
                    {@render scene(item.scene)}
                </div>
                <div class="p-6 sm:p-8">
                    <Heading as="h3" class="mb-0 text-xl/snug tracking-tight">
                        {item.title}
                    </Heading>
                    <p class="mt-2 max-w-md text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
