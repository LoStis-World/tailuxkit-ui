<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaLink = { label: string; href: string };

    export type CtaStat = { value: string; label: string };

    export type CtaStatsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: CtaLink;
        secondary?: CtaLink | null;
        actions?: Snippet;
        stats?: CtaStat[];
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Free for 30 days',
        title = 'Speak more Spanish by next month',
        description = 'Take the level test, pick a goal and do your first lesson today.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'See the courses', href: '#' },
        actions,
        stats = [
            { value: '10 min', label: 'a lesson on average' },
            { value: '14,000', label: 'learners this month' },
            { value: '4.8/5', label: 'average rating' },
        ],
        effect = 'none',
        class: className,
        ...restProps
    }: CtaStatsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-stats"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="@container overflow-clip rounded-[calc(var(--radius)*3)] bg-foreground text-background"
    >
        <div
            class="grid gap-10 p-6 pb-14 sm:p-12 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
        >
            <div class="max-w-2xl">
                {#if eyebrow}
                    <p class="mb-4 text-sm font-medium text-background/70">
                        {eyebrow}
                    </p>
                {/if}
                <Heading as="h2" class="mb-0 text-balance text-background">
                    {title}
                </Heading>
                {#if description}
                    <p class="mt-5 max-w-lg text-pretty text-background/75">
                        {description}
                    </p>
                {/if}
            </div>
            <div class="flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <ActionButton
                        size="lg"
                        href={primary.href}
                        {effect}
                        class="[--action-fill-text:var(--foreground)] [--action-fill:var(--background)]"
                    >
                        {primary.label}
                    </ActionButton>
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="outline"
                            class="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background dark:bg-transparent dark:hover:bg-background/10"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>

        {#if stats.length}
            <dl
                class="view-track grid gap-y-10 px-6 pb-8 sm:px-12 sm:pb-12 md:auto-cols-auto md:grid-flow-col md:justify-between md:gap-x-8"
            >
                {#each stats as stat (stat.label)}
                    <div class="flex flex-col-reverse gap-2">
                        <dt class="text-background/70">{stat.label}</dt>
                        <dd
                            class="overflow-clip font-heading text-[clamp(4rem,9cqw,7.5rem)]/[1] font-semibold tracking-tighter whitespace-nowrap"
                        >
                            <span
                                class="block view-steps [--move-from:0_100%] [--move-to:0_0] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-move] [--view-to:0.34]"
                            >
                                {stat.value}
                            </span>
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>
</section>
