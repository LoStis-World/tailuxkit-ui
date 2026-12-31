<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsReceiptItem = {
        time: string;
        title: string;
        description: string;
    };

    export type StepsReceiptProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        receiptTitle?: string;
        receiptNote?: string;
        items?: StepsReceiptItem[];
        total?: { label: string; value: string };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'A typical order',
        title = 'Ordered at breakfast, at your door the next day',
        description = 'This is what happens to a parcel between your click and your doorbell, with the times from an order last Tuesday.',
        receiptTitle = 'Order 20418',
        receiptNote = 'Tuesday, June 3',
        items = [
            {
                time: '08:12',
                title: 'Order placed',
                description: 'Payment checked, stock reserved.',
            },
            {
                time: '10:40',
                title: 'Packed',
                description: 'Paper box, no plastic filler.',
            },
            {
                time: '15:05',
                title: 'Handed to the courier',
                description: 'Tracking link sent by email.',
            },
            {
                time: '09:30',
                title: 'Delivered',
                description: 'Next morning, left with a neighbor.',
            },
        ],
        total = { label: 'Door to door', value: '25 h 18 min' },
        class: className,
        ...restProps
    }: StepsReceiptProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-receipt"
    {...restProps}
    class={cn(
        'view-track mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center',
        className,
    )}
>
    <div>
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
    <div
        class="relative mx-auto w-full max-w-lg overflow-clip px-7 pb-8 before:absolute before:inset-x-0 before:top-0 before:z-1 before:h-4 before:rounded-full before:bg-foreground"
    >
        <div
            data-tlxk="steps-receipt-paper"
            class="mt-2 bg-card px-7 pt-12 pb-12 view-steps [--move-from:0_-85%] [--move-to:0_0] [--view-ease:linear] [--view-edge:cover] [--view-from:0.12] [--view-steps:view-move] [--view-to:0.44] tabular-nums text-card-foreground shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/1rem_100%] dark:border-x"
        >
            <div class="text-center">
                <p class="text-xl font-semibold">
                    {receiptTitle}
                </p>
                {#if receiptNote}
                    <p class="mt-1 text-muted-foreground">{receiptNote}</p>
                {/if}
            </div>
            <ol role="list" class="mt-6 border-y border-dashed py-2">
                {#each items as item (item.title)}
                    <li
                        data-tlxk="steps-receipt-step"
                        class="grid grid-cols-[auto_1fr] gap-x-4 py-3 not-last:border-b not-last:border-dashed"
                    >
                        <span class="text-muted-foreground tabular-nums">
                            {item.time}
                        </span>
                        <div>
                            <Heading
                                as="h3"
                                class="mb-0 text-base font-semibold"
                            >
                                {item.title}
                            </Heading>
                            <p class="mt-0.5 text-pretty text-muted-foreground">
                                {item.description}
                            </p>
                        </div>
                    </li>
                {/each}
            </ol>
            {#if total}
                <p class="mt-5 flex justify-between text-xl font-semibold">
                    <span>{total.label}</span>
                    <span class="tabular-nums">{total.value}</span>
                </p>
            {/if}
        </div>
    </div>
</section>
