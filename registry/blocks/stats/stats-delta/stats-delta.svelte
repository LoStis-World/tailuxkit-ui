<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsDeltaItem = {
        label: string;
        before: string;
        after: string;
        change: string;
    };

    export type StatsDeltaProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        beforeLabel?: string;
        afterLabel?: string;
        items?: StatsDeltaItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Restaurants after one year',
        title = 'What changes when you deliver with us',
        description = 'Median numbers from 1,200 restaurants that joined last year.',
        beforeLabel = 'Before',
        afterLabel = 'After',
        items = [
            {
                label: 'Orders per week',
                before: '140',
                after: '310',
                change: '+121%',
            },
            {
                label: 'Average basket',
                before: '€24',
                after: '€29',
                change: '+21%',
            },
            {
                label: 'Time to door',
                before: '41 min',
                after: '26 min',
                change: '−37%',
            },
            {
                label: 'Repeat customers',
                before: '18%',
                after: '34%',
                change: '+16 pts',
            },
        ],
        class: className,
        ...restProps
    }: StatsDeltaProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="stats-delta"
    {...restProps}
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12 max-w-2xl">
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
    <dl class="border-t">
        {#each items as item (item.label)}
            <div
                data-tlxk="stats-delta-row"
                class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 border-b py-6 md:grid-cols-[minmax(0,1fr)_auto_auto]"
            >
                <dt class="font-medium md:text-lg">{item.label}</dt>
                <dd
                    class="col-span-2 row-start-2 flex items-center gap-3 md:col-span-1 md:row-start-1 md:col-start-2"
                >
                    <span
                        class="font-heading text-xl text-muted-foreground tabular-nums line-through decoration-1 sm:text-2xl"
                    >
                        <span class="sr-only">{beforeLabel}:</span>
                        {item.before}
                    </span>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-5 text-muted-foreground"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                    <span
                        class="font-heading text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl"
                    >
                        <span class="sr-only">{afterLabel}:</span>
                        {item.after}
                    </span>
                </dd>
                <dd
                    class="col-start-2 row-start-1 justify-self-end md:col-start-3"
                >
                    <span
                        class="rounded-full bg-primary px-2.5 py-1 text-sm font-semibold text-primary-foreground tabular-nums"
                    >
                        {item.change}
                    </span>
                </dd>
            </div>
        {/each}
    </dl>
</section>
