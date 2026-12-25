<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosTableItem = {
        name: string;
        src?: string;
        href?: string;
        use: string;
        since: string;
    };

    export type LogosTableProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        nameLabel?: string;
        useLabel?: string;
        sinceLabel?: string;
        items?: LogosTableItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Customers',
        title = 'Who runs on our sensors',
        description = 'And what they measure with them.',
        nameLabel = 'Customer',
        useLabel = 'What for',
        sinceLabel = 'Since',
        items = [
            {
                name: 'Halden',
                use: 'Humidity in 14 greenhouses',
                since: '2019',
            },
            { name: 'Quillsby', use: 'Cold chain for vaccines', since: '2020' },
            { name: 'Ostra', use: 'Water level in the harbor', since: '2021' },
            {
                name: 'Brightfold',
                use: 'Vibration in paper mills',
                since: '2022',
            },
            { name: 'Pinecast', use: 'Soil under young trees', since: '2024' },
        ],
        class: className,
        ...restProps
    }: LogosTableProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-table"
    {...restProps}
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 max-w-2xl">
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
    <table class="w-full text-sm sm:text-base">
        <thead class="text-sm text-muted-foreground">
            <tr class="border-b">
                <th scope="col" class="py-3 pe-4 text-start font-medium">
                    {nameLabel}
                </th>
                <th scope="col" class="py-3 pe-4 text-start font-medium">
                    {useLabel}
                </th>
                <th scope="col" class="py-3 text-end font-medium">
                    {sinceLabel}
                </th>
            </tr>
        </thead>
        <tbody>
            {#each items as item (item.name)}
                <tr
                    data-tlxk="logos-table-row"
                    class="border-b transition-colors hover:bg-muted/60"
                >
                    <th
                        scope="row"
                        class="py-5 pe-4 text-start font-heading text-lg font-semibold tracking-tight sm:text-2xl"
                    >
                        <svelte:element
                            this={item.href ? 'a' : 'span'}
                            href={item.href}
                            class="inline-block rounded-sm underline-offset-4 outline-none [a&]:hover:underline [a&]:focus-visible:ring-[3px] [a&]:focus-visible:ring-ring/50"
                        >
                            {#if item.src}
                                <img
                                    src={item.src}
                                    alt={item.name}
                                    loading="lazy"
                                    class="h-7 w-auto max-w-32 object-contain"
                                />
                            {:else}
                                {item.name}
                            {/if}
                        </svelte:element>
                    </th>
                    <td class="py-5 pe-4 text-pretty">{item.use}</td>
                    <td
                        class="py-5 text-end text-muted-foreground tabular-nums"
                    >
                        {item.since}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>
