<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ComparisonCardsOption = {
        name: string;
        tagline: string;
        pros: string[];
        cons: string[];
        highlight?: boolean;
    };

    export type ComparisonCardsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        badge?: string;
        prosLabel?: string;
        consLabel?: string;
        options?: ComparisonCardsOption[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Honest comparison',
        title = 'Pick what fits your studio',
        badge = 'Our pick',
        prosLabel = 'Good at',
        consLabel = 'Falls short on',
        options = [
            {
                name: 'Spreadsheet',
                tagline: 'Free and flexible',
                pros: ['Everyone knows it', 'No new account'],
                cons: [
                    'No reminders',
                    'Clients see raw cells',
                    'Breaks with many projects',
                ],
            },
            {
                name: 'YourProject',
                tagline: 'Built for client work',
                highlight: true,
                pros: [
                    'Templates per project type',
                    'Client portal included',
                    'Weekly updates written for you',
                ],
                cons: ['No offline mode yet'],
            },
            {
                name: 'Big project suite',
                tagline: 'Every feature there is',
                pros: ['Gantt charts and budgets', 'Huge integration list'],
                cons: ['Weeks to set up', 'Priced per seat for clients'],
            },
        ],
        class: className,
        ...restProps
    }: ComparisonCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="comparison-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <ul role="list" class="grid gap-4 md:grid-cols-3 md:items-center">
        {#each options as option (option.name)}
            <li
                data-tlxk="comparison-cards-option"
                class={cn(
                    'rounded-[calc(var(--radius)*2.5)] p-6 sm:p-8',
                    option.highlight
                        ? 'bg-foreground text-background md:py-12'
                        : 'border bg-card',
                )}
            >
                <div class="flex items-start justify-between gap-3">
                    <Heading
                        as="h3"
                        class="mb-0 text-xl font-semibold tracking-tight text-current"
                    >
                        {option.name}
                    </Heading>
                    {#if option.highlight && badge}
                        <span
                            class="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground"
                        >
                            {badge}
                        </span>
                    {/if}
                </div>
                <p
                    class={cn(
                        'mt-1 text-sm',
                        option.highlight
                            ? 'opacity-75'
                            : 'text-muted-foreground',
                    )}
                >
                    {option.tagline}
                </p>

                <Heading
                    as="h4"
                    class="mt-6 mb-2 text-xs font-medium tracking-wide text-current uppercase opacity-70"
                >
                    {prosLabel}
                </Heading>
                <ul role="list" class="flex flex-col gap-2 text-sm">
                    {#each option.pros as pro (pro)}
                        <li class="flex gap-2.5">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="mt-0.5 size-4 shrink-0"
                            >
                                <path d="m5 12 5 5 9-10" />
                            </svg>
                            {pro}
                        </li>
                    {/each}
                </ul>

                <Heading
                    as="h4"
                    class="mt-6 mb-2 text-xs font-medium tracking-wide text-current uppercase opacity-70"
                >
                    {consLabel}
                </Heading>
                <ul
                    role="list"
                    class={cn(
                        'flex flex-col gap-2 text-sm',
                        option.highlight
                            ? 'opacity-80'
                            : 'text-muted-foreground',
                    )}
                >
                    {#each option.cons as con (con)}
                        <li class="flex gap-2.5">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                class="mt-0.5 size-4 shrink-0"
                            >
                                <path d="M7 7l10 10M17 7 7 17" />
                            </svg>
                            {con}
                        </li>
                    {/each}
                </ul>
            </li>
        {/each}
    </ul>
</section>
