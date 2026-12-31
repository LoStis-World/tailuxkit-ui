<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsDeckItem = {
        title: string;
        description: string;
    };

    export type StepsDeckProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        label?: string;
        items?: StepsDeckItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How ordering works',
        title = 'From basket to doorstep in four steps',
        description = 'No account needed. You can stop after any step and your basket waits for you.',
        label = 'Steps',
        items = [
            {
                title: 'Fill your basket',
                description:
                    'Add what you need. Sizes and colors are checked against the stock as you go.',
            },
            {
                title: 'Pay the way you like',
                description:
                    'Card, wallet or an invoice that is due in 30 days. Nothing is charged until we ship.',
            },
            {
                title: 'Follow the parcel',
                description:
                    'A tracking link arrives by email the moment the parcel leaves the warehouse.',
            },
            {
                title: 'Send back for free',
                description:
                    'Changed your mind? Print the label from the email within 30 days.',
            },
        ],
        class: className,
        ...restProps
    }: StepsDeckProps = $props();

    const uid = $props.id();
    const pad = (n: number) => String(n).padStart(2, '0');
    const arrow =
        'grid size-12 place-items-center rounded-full bg-muted transition-colors duration-300';
</script>

{#snippet chevron(up: boolean)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class={cn('size-5', up && 'rotate-180')}
    >
        <path d="m6 9 6 6 6-6" />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="steps-deck"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center',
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
        role="radiogroup"
        aria-label={label}
        data-tlxk="steps-deck-deck"
        class="relative grid pb-8"
    >
        <div
            aria-hidden="true"
            class="absolute inset-x-8 top-4 bottom-0 rounded-[calc(var(--radius)*3)] border bg-muted/60"
        ></div>
        <div
            aria-hidden="true"
            class="absolute inset-x-4 top-2 bottom-4 rounded-[calc(var(--radius)*3)] border bg-muted"
        ></div>
        {#each items as item, i (item.title)}
            <input
                type="radio"
                name="{uid}-step"
                id="{uid}-{i}"
                value={i}
                checked={i === 0}
                aria-label="{pad(i + 1)} of {pad(items.length)}: {item.title}"
                class="sr-only"
            />
            <div
                data-tlxk="steps-deck-panel"
                class="invisible relative z-1 flex min-h-80 translate-y-4 flex-col rounded-[calc(var(--radius)*3)] border bg-card p-7 text-card-foreground opacity-0 shadow-sm transition-[opacity,translate,visibility] duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] col-start-1 row-start-1 motion-reduce:transition-none sm:p-9 [:checked+&]:visible [:checked+&]:translate-y-0 [:checked+&]:opacity-100 [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                <div class="flex items-center justify-between gap-4">
                    <p class="text-muted-foreground tabular-nums">
                        <span class="text-foreground">{pad(i + 1)}</span>
                        / {pad(items.length)}
                    </p>
                    <div aria-hidden="true" class="flex gap-2">
                        {#if i > 0}
                            <label
                                for="{uid}-{i - 1}"
                                class={cn(
                                    arrow,
                                    'cursor-pointer hover:bg-foreground/15',
                                )}
                            >
                                {@render chevron(true)}
                            </label>
                        {:else}
                            <span class={cn(arrow, 'opacity-35')}>
                                {@render chevron(true)}
                            </span>
                        {/if}
                        {#if i < items.length - 1}
                            <label
                                for="{uid}-{i + 1}"
                                class={cn(
                                    arrow,
                                    'cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90',
                                )}
                            >
                                {@render chevron(false)}
                            </label>
                        {:else}
                            <span class={cn(arrow, 'opacity-35')}>
                                {@render chevron(false)}
                            </span>
                        {/if}
                    </div>
                </div>
                <p
                    aria-hidden="true"
                    class="mt-auto pt-10 font-heading text-7xl font-semibold tracking-tight text-primary/20 tabular-nums"
                >
                    {pad(i + 1)}
                </p>
                <Heading as="h3" class="mt-2 mb-0 text-2xl font-semibold">
                    {item.title}
                </Heading>
                <p class="mt-2 text-pretty text-muted-foreground">
                    {item.description}
                </p>
            </div>
        {/each}
    </div>
</section>
