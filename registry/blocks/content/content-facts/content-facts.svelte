<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentFactsFact = {
        label: string;
        value: string;
        detail?: string;
    };

    export type ContentFactsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        facts?: ContentFactsFact[];
        source?: string;
        link?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'In short',
        title = 'Spring tide has nothing to do with spring',
        description = 'It happens twice a month, when sun and moon pull along the same line. The water rises higher and falls lower than usual, so plan both ways.',
        facts = [
            {
                label: 'When',
                value: 'Every 14.8 days',
                detail: 'A day or two after full and new moon',
            },
            {
                label: 'How much',
                value: '+20 %',
                detail: 'On top of the average range',
            },
            {
                label: 'Watch out for',
                value: 'Low water',
                detail: 'The gangway gets steep and keels touch the ground',
            },
        ],
        source = 'Measured at 41 Ebb gauges, 2024 and 2025',
        link = { label: 'See the next one', href: '#' },
        class: className,
        ...restProps
    }: ContentFactsProps = $props();

    const uid = $props.id();
</script>

<aside
    bind:this={ref}
    data-tlxk="content-facts"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid gap-x-16 gap-y-10 rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-10 lg:grid-cols-[2fr_3fr] lg:p-14"
    >
        <div class="flex flex-col items-start">
            {#if eyebrow}
                <p
                    class="mb-4 text-sm font-medium text-[var(--primary-text,var(--primary))]"
                >
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" id="{uid}-title" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            {#if link}
                <Button href={link.href} variant="outline" class="mt-8">
                    {link.label}
                </Button>
            {/if}
        </div>

        <div class="flex flex-col justify-between gap-6">
            <dl>
                {#each facts as fact, f (f)}
                    <div
                        class="grid gap-x-8 gap-y-1 border-t border-foreground/10 py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
                    >
                        <dt class="text-muted-foreground sm:pt-1.5">
                            {fact.label}
                        </dt>
                        <dd>
                            <span
                                class="block font-heading text-2xl font-semibold tracking-tight"
                            >
                                {fact.value}
                            </span>
                            {#if fact.detail}
                                <span
                                    class="mt-1 block text-pretty text-muted-foreground"
                                >
                                    {fact.detail}
                                </span>
                            {/if}
                        </dd>
                    </div>
                {/each}
            </dl>
            {#if source}
                <p class="text-sm text-muted-foreground">{source}</p>
            {/if}
        </div>
    </div>
</aside>
