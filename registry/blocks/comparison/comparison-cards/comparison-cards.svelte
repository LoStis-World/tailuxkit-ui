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
                name: 'Plainboard',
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-12 max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <ul
        role="list"
        class="grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-3"
    >
        {#each options as option (option.name)}
            <li
                data-tlxk="comparison-cards-option"
                class={cn(
                    'p-6 sm:p-8',
                    option.highlight
                        ? 'bg-foreground text-background'
                        : 'bg-muted',
                )}
            >
                <div class="flex items-start justify-between gap-3">
                    <Heading
                        as="h3"
                        class="mb-0 text-2xl/snug font-semibold tracking-tight text-current"
                    >
                        {option.name}
                    </Heading>
                    {#if option.highlight && badge}
                        <span
                            class="rounded-full bg-primary mt-0.5 shrink-0 px-3 py-1 text-sm font-medium text-primary-foreground"
                        >
                            {badge}
                        </span>
                    {/if}
                </div>
                <p
                    class={cn(
                        'mt-1',
                        option.highlight
                            ? 'opacity-75'
                            : 'text-muted-foreground',
                    )}
                >
                    {option.tagline}
                </p>

                <Heading
                    as="h4"
                    class="mt-8 mb-3 text-base font-semibold text-current"
                >
                    {prosLabel}
                </Heading>
                <ul role="list" class="flex flex-col gap-2.5">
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
                                class="mt-0.5 size-5 shrink-0"
                            >
                                <path d="m5 12 5 5 9-10" />
                            </svg>
                            {pro}
                        </li>
                    {/each}
                </ul>

                <Heading
                    as="h4"
                    class="mt-8 mb-3 text-base font-semibold text-current"
                >
                    {consLabel}
                </Heading>
                <ul
                    role="list"
                    class={cn(
                        'flex flex-col gap-2.5',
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
                                class="mt-0.5 size-5 shrink-0"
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
