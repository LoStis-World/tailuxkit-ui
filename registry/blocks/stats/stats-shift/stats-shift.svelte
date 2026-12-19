<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsShiftItem = {
        label: string;
        before: number;
        after: number;
        highlight?: boolean;
    };

    export type StatsShiftProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: StatsShiftItem[];
        beforeLabel?: string;
        afterLabel?: string;
        unit?: string;
        grain?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { GrainChart } from '@/components/grain-chart';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Harbour bridge, one year on',
        title = 'What one bike bridge changed',
        description = 'We asked the same 400 people how they get to work, before the bridge opened and a year later. Pull the slider to watch them switch.',
        items = [
            { label: 'Car', before: 210, after: 120 },
            { label: 'Bus', before: 90, after: 85 },
            { label: 'Bike', before: 60, after: 150, highlight: true },
            { label: 'On foot', before: 40, after: 45 },
        ],
        beforeLabel = 'Before',
        afterLabel = 'One year later',
        unit = 'One grain is one person.',
        grain = 1,
        class: className,
        ...restProps
    }: StatsShiftProps = $props();

    const uid = $props.id();

    let mix = $state(0);

    const groups = $derived(
        items.map(({ label, before, highlight }) => ({
            label,
            value: before,
            highlight,
        })),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="stats-shift"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-16"
    >
        <div>
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
            {#if description}
                <p class="mt-4 text-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            <dl class="sr-only">
                {#each items as item (item.label)}
                    <div>
                        <dt>{item.label}</dt>
                        <dd>{beforeLabel}: {item.before}</dd>
                        <dd>{afterLabel}: {item.after}</dd>
                    </div>
                {/each}
            </dl>
        </div>
        <div>
            <div aria-hidden="true">
                <GrainChart
                    {groups}
                    next={items.map(({ after }) => after)}
                    {mix}
                    {grain}
                    class="h-96"
                />
            </div>
            <div class="mt-8">
                <label for="{uid}-mix" class="sr-only">
                    {beforeLabel} / {afterLabel}
                </label>
                <input
                    id="{uid}-mix"
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    bind:value={mix}
                    aria-valuetext={mix < 0.01
                        ? beforeLabel
                        : mix > 0.99
                          ? afterLabel
                          : `${Math.round(mix * 100)}%`}
                    style:--mix="{mix * 100}%"
                    class="block h-6 w-full cursor-ew-resize appearance-none rounded-full bg-transparent outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-linear-to-r [&::-webkit-slider-runnable-track]:from-primary [&::-webkit-slider-runnable-track]:from-(percentage:--mix) [&::-webkit-slider-runnable-track]:to-border [&::-webkit-slider-runnable-track]:to-(percentage:--mix) rtl:[&::-webkit-slider-runnable-track]:bg-linear-to-l forced-colors:[&::-webkit-slider-runnable-track]:border [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-linear-to-r [&::-moz-range-track]:from-primary [&::-moz-range-track]:from-(percentage:--mix) [&::-moz-range-track]:to-border [&::-moz-range-track]:to-(percentage:--mix) rtl:[&::-moz-range-track]:bg-linear-to-l forced-colors:[&::-moz-range-track]:border [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-primary [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-primary"
                />
                <div
                    class="mt-1 flex justify-between gap-4 text-sm font-medium"
                >
                    <button
                        type="button"
                        aria-pressed={mix < 0.01}
                        onclick={() => (mix = 0)}
                        class="min-h-9 cursor-pointer rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:text-foreground"
                    >
                        {beforeLabel}
                    </button>
                    <button
                        type="button"
                        aria-pressed={mix > 0.99}
                        onclick={() => (mix = 1)}
                        class="min-h-9 cursor-pointer rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:text-foreground"
                    >
                        {afterLabel}
                    </button>
                </div>
            </div>
            {#if unit}
                <p class="mt-4 text-center text-sm text-muted-foreground">
                    {unit}
                </p>
            {/if}
        </div>
    </div>
</section>
