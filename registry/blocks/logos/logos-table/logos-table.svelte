<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosTableItem = {
        name: string;
        src?: PictureSource;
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
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Customers',
        title = 'Who plans the week with us',
        description = 'And what they keep in the calendar.',
        nameLabel = 'Customer',
        useLabel = 'What for',
        sinceLabel = 'Since',
        items = [
            {
                name: 'Halden',
                use: 'Ward rota for 120 nurses',
                since: '2019',
            },
            { name: 'Quillsby', use: 'Rooms on three floors', since: '2020' },
            { name: 'Ostra', use: 'Dock shifts, day and night', since: '2021' },
            {
                name: 'Brightfold',
                use: 'Vacation in four offices',
                since: '2022',
            },
            { name: 'Pinecast', use: 'Slots in five studios', since: '2024' },
        ],
        class: className,
        ...restProps
    }: LogosTableProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-table"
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
            <p class="mt-6 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <table class="w-full">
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
        <tbody class="[&:has(tr:hover)>tr:not(:hover)]:text-foreground/40">
            {#each items as item (item.name)}
                <tr
                    data-tlxk="logos-table-row"
                    class="border-b transition-colors duration-500 motion-reduce:transition-none"
                >
                    <th
                        scope="row"
                        class="py-6 pe-4 text-start font-heading font-semibold tracking-tight sm:py-8"
                    >
                        <svelte:element
                            this={item.href ? 'a' : 'span'}
                            href={item.href}
                            class="inline-block rounded-sm underline-offset-4 outline-none [a&]:hover:underline [a&]:focus-visible:ring-[3px] [a&]:focus-visible:ring-ring/50"
                        >
                            {#if item.src}
                                <Picture
                                    sizes="8rem"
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
                    <td class="py-6 pe-4 text-pretty sm:py-8">{item.use}</td>
                    <td class="py-6 text-end tabular-nums opacity-70 sm:py-8">
                        {item.since}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>
