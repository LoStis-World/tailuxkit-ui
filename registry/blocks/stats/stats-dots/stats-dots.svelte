<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsDotsItem = {
        value: number;
        label: string;
    };

    export type StatsDotsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: StatsDotsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Out of every 100 orders',
        title = 'Most food arrives while it is still hot',
        description = 'Figures from the last twelve months, rounded to whole orders.',
        items = [
            { value: 92, label: 'arrive in under 25 minutes' },
            { value: 64, label: 'come from a kitchen within 2 km' },
            { value: 7, label: 'need a message to the customer' },
        ],
        class: className,
        ...restProps
    }: StatsDotsProps = $props();

    function share(value: number): string {
        const filled = Math.min(100, Math.max(0, Math.round(value)));
        const full = Math.floor(filled / 10) * 10;
        const rest = (filled % 10) * 10;

        return `polygon(0 0, 100% 0, 100% ${full}%, ${rest}% ${full}%, ${rest}% ${full + 10}%, 0 ${full + 10}%)`;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="stats-dots"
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
    <dl
        class="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16"
    >
        {#each items as item (item.label)}
            <div data-tlxk="stats-dots-item" class="view-track flex flex-col">
                <dt class="order-3 mt-3 text-pretty text-muted-foreground">
                    {item.label}
                </dt>
                <dd
                    class="order-2 mt-8 font-heading text-7xl/none font-semibold tracking-tighter tabular-nums"
                >
                    {item.value}
                </dd>
                <dd
                    aria-hidden="true"
                    class="relative order-1 -mx-[1%] aspect-square bg-[radial-gradient(circle_closest-side,currentColor_78%,transparent_82%)] bg-size-[calc(100%/10)_calc(100%/10)] text-foreground/12"
                >
                    <span
                        class="absolute inset-0 view-steps [--clip-from:inset(0_0_100%_0)] [--clip-to:inset(0)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.1] [--view-steps:view-clip] [--view-to:0.46]"
                    >
                        <span
                            style:clip-path={share(item.value)}
                            class="block size-full bg-[radial-gradient(circle_closest-side,currentColor_78%,transparent_82%)] bg-size-[calc(100%/10)_calc(100%/10)] text-primary"
                        ></span>
                    </span>
                </dd>
            </div>
        {/each}
    </dl>
</section>
