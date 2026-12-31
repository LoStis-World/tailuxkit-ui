<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonPlan = {
        name: string;
        price?: string;
        highlight?: boolean;
    };

    export type ComparisonValue = boolean | string;

    export type ComparisonRow = {
        feature: string;
        values: ComparisonValue[];
    };

    export type ComparisonGroup = {
        title: string;
        rows: ComparisonRow[];
    };

    export type ComparisonTableProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        plans?: ComparisonPlan[];
        groups?: ComparisonGroup[];
        includedLabel?: string;
        excludedLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Compare plans',
        title = 'Everything in each plan',
        description = 'All plans include boards and client updates. The differences are in team size and control.',
        plans = [
            { name: 'Solo', price: '€9' },
            { name: 'Studio', price: '€29', highlight: true },
            { name: 'Agency', price: '€79' },
        ],
        groups = [
            {
                title: 'Projects',
                rows: [
                    {
                        feature: 'Active projects',
                        values: ['20', 'Unlimited', 'Unlimited'],
                    },
                    {
                        feature: 'Client updates',
                        values: [true, true, true],
                    },
                    {
                        feature: 'Time tracking',
                        values: [false, true, true],
                    },
                ],
            },
            {
                title: 'Team',
                rows: [
                    {
                        feature: 'Team members',
                        values: ['1', '3', 'Unlimited'],
                    },
                    {
                        feature: 'Approval steps',
                        values: [false, false, true],
                    },
                    {
                        feature: 'Priority support',
                        values: [false, false, true],
                    },
                ],
            },
        ],
        includedLabel = 'Included',
        excludedLabel = 'Not included',
        class: className,
        ...restProps
    }: ComparisonTableProps = $props();

    const highlighted = (index: number) => plans[index]?.highlight === true;
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-table"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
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

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div
        role="region"
        aria-label={title}
        tabindex="0"
        class="relative overflow-x-auto rounded-[calc(var(--radius)*1.5)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
        <table class="w-full min-w-xl border-collapse">
            <caption class="sr-only">{title}</caption>
            <thead>
                <tr>
                    <td class="sticky left-0 z-1 bg-background p-4"></td>
                    {#each plans as plan, p (plan.name)}
                        <th
                            scope="col"
                            class={cn(
                                'px-4 pt-6 pb-5 text-center align-bottom first-of-type:ps-4',
                                highlighted(p) &&
                                    'rounded-t-[calc(var(--radius)*2)] bg-muted',
                            )}
                        >
                            <span class="block text-xl/snug font-semibold">
                                {plan.name}
                            </span>
                            {#if plan.price}
                                <span
                                    class="mt-1 block font-normal text-muted-foreground"
                                >
                                    {plan.price}
                                </span>
                            {/if}
                        </th>
                    {/each}
                </tr>
            </thead>
            {#each groups as group (group.title)}
                <tbody class="group/body">
                    <tr>
                        <th
                            scope="rowgroup"
                            class="sticky left-0 z-1 bg-background pt-10 pb-3 text-left text-xl/snug font-semibold"
                        >
                            {group.title}
                        </th>
                        {#each plans as plan, p (plan.name)}
                            <td class={cn(highlighted(p) && 'bg-muted')}></td>
                        {/each}
                    </tr>
                    {#each group.rows as row (row.feature)}
                        <tr class="group/row border-t">
                            <th
                                scope="row"
                                class="sticky left-0 z-1 bg-background py-4 pe-4 text-left font-normal"
                            >
                                {row.feature}
                            </th>
                            {#each plans as plan, p (plan.name)}
                                {const value = $derived(row.values[p])}
                                <td
                                    class={cn(
                                        'p-4 text-center',
                                        highlighted(p) &&
                                            'bg-muted group-last/body:group-last/row:rounded-b-[calc(var(--radius)*2)]',
                                    )}
                                >
                                    {#if value === true}
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2.5"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            aria-hidden="true"
                                            class="mx-auto size-5 text-[var(--primary-text,var(--primary))]"
                                        >
                                            <path d="M5 12.5 10 17.5 19 7" />
                                        </svg>
                                        <span class="sr-only">
                                            {includedLabel}
                                        </span>
                                    {:else if value === false || value === undefined}
                                        <span
                                            aria-hidden="true"
                                            class="text-muted-foreground"
                                        >
                                            –
                                        </span>
                                        <span class="sr-only">
                                            {excludedLabel}
                                        </span>
                                    {:else}
                                        {value}
                                    {/if}
                                </td>
                            {/each}
                        </tr>
                    {/each}
                </tbody>
            {/each}
        </table>
    </div>
</section>
