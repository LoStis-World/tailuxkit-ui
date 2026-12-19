<script lang="ts" module>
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Try it with your own numbers',
        title = 'Speak more Spanish by next month',
        description = 'Take the level test, pick a goal and do your first lesson today. Free for 30 days.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'Book a demo', href: '#' },
        actions,
        stats = [
            { value: '10 min', label: 'a lesson on average' },
            { value: '14,000', label: 'learners this month' },
            { value: '4.8/5', label: 'average rating' },
        ],
        class: className,
        ...restProps
    }: CtaStatsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-stats"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="overflow-clip rounded-[calc(var(--radius)*2)] bg-foreground text-background"
    >
        <div
            class="grid gap-8 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-end"
        >
            <div class="max-w-xl">
                {#if eyebrow}
                    <p class="mb-4 text-sm font-medium text-background/70">
                        {eyebrow}
                    </p>
                {/if}
                <Heading as="h2" class="mb-0 text-background">{title}</Heading>
                {#if description}
                    <p class="mt-4 text-lg text-pretty text-background/75">
                        {description}
                    </p>
                {/if}
            </div>
            <div class="flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <Button href={primary.href} size="lg">
                        {primary.label}
                    </Button>
                    {#if secondary}
                        <Button
                            href={secondary.href}
                            size="lg"
                            variant="outline"
                            class="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>

        {#if stats.length}
            <dl
                class="grid border-t border-background/15 sm:grid-cols-3 sm:divide-x sm:divide-background/15"
            >
                {#each stats as stat (stat.label)}
                    <div
                        class="flex flex-col-reverse gap-1 border-b border-background/15 px-8 py-6 last:border-b-0 sm:border-b-0 sm:px-12"
                    >
                        <dt class="text-sm text-background/70">{stat.label}</dt>
                        <dd
                            class="font-heading text-3xl font-semibold tracking-tight"
                        >
                            {stat.value}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>
</section>
