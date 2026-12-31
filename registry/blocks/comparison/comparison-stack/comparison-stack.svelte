<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonStackTool = {
        name: string;
        purpose: string;
        price: number;
    };

    export type ComparisonStackProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        tools?: ComparisonStackTool[];
        totalLabel?: string;
        product?: { name: string; price: number; note?: string };
        currency?: string;
        period?: string;
        link?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Replace the stack',
        title = 'Five tools, one bill',
        description = 'What a small studio usually pays to run client projects, and what the same work costs in one place.',
        tools = [
            { name: 'Task board', purpose: 'Tasks and deadlines', price: 24 },
            {
                name: 'Client portal',
                purpose: 'Sharing work with clients',
                price: 29,
            },
            { name: 'Time tracker', purpose: 'Hours per project', price: 18 },
            { name: 'Forms tool', purpose: 'Briefs and intake', price: 15 },
            { name: 'Docs app', purpose: 'Notes and specs', price: 12 },
        ],
        totalLabel = 'Together',
        product = {
            name: 'Plainboard',
            price: 39,
            note: 'All of the above, for up to ten people.',
        },
        currency = 'USD',
        period = 'a month',
        link = { label: 'Start free', href: '#' },
        class: className,
        ...restProps
    }: ComparisonStackProps = $props();

    const money = $derived(
        new Intl.NumberFormat('en', {
            style: 'currency',
            currency,
            maximumFractionDigits: 0,
        }),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-stack"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-16',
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

    <div class="view-track rounded-[calc(var(--radius)*2.5)] bg-muted p-2">
        <ul role="list" class="divide-y divide-foreground/10 px-4 pt-2">
            {#each tools as tool, i (tool.name)}
                <li
                    style:--view-from={0.2 + (i / tools.length) * 0.22}
                    style:--view-to={0.28 + (i / tools.length) * 0.22}
                    class="flex items-center justify-between gap-4 py-4"
                >
                    <span class="min-w-0">
                        <span
                            class="relative block w-fit leading-snug font-medium after:absolute after:-inset-x-1 after:top-1/2 after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:view-steps after:[--scale-from:0_1] after:[--scale-to:1_1] after:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] after:[--view-edge:cover] after:[--view-steps:view-scale]"
                        >
                            {tool.name}
                        </span>
                        <span class="block text-muted-foreground">
                            {tool.purpose}
                        </span>
                    </span>
                    <span class="shrink-0 text-muted-foreground tabular-nums">
                        {money.format(tool.price)}
                    </span>
                </li>
            {/each}
        </ul>
        <p
            class="flex items-baseline justify-between gap-4 border-t border-dashed border-foreground/20 px-4 py-5"
        >
            <span class="text-muted-foreground">{totalLabel}</span>
            <s
                class="font-heading text-2xl font-semibold text-muted-foreground tabular-nums decoration-2"
            >
                {money.format(tools.reduce((sum, tool) => sum + tool.price, 0))}
                <span class="text-base font-normal">{period}</span>
            </s>
        </p>
        {#if product}
            <div
                data-tlxk="comparison-stack-product"
                class="flex flex-wrap items-center justify-between gap-4 rounded-[calc(var(--radius)*2)] bg-foreground p-6 text-background"
            >
                <div class="min-w-0">
                    <p class="text-xl/snug font-semibold">{product.name}</p>
                    {#if product.note}
                        <p class="opacity-75">{product.note}</p>
                    {/if}
                </div>
                <p class="flex items-baseline gap-1.5">
                    <span
                        class="font-heading text-4xl font-semibold tracking-tight tabular-nums"
                    >
                        {money.format(product.price)}
                    </span>
                    <span class="opacity-75">{period}</span>
                </p>
                {#if link}
                    <Button
                        size="lg"
                        href={link.href}
                        class="w-full bg-background text-foreground hover:bg-background/85 focus-visible:ring-background/60"
                    >
                        {link.label}
                    </Button>
                {/if}
            </div>
        {/if}
    </div>
</section>
