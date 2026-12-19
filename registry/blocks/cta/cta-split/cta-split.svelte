<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaLink = { label: string; href: string };

    export type CtaSplitProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: CtaLink;
        secondary?: CtaLink | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Ready when you are',
        title = 'Move your bookings over this weekend',
        description = 'Import your calendar and client list in one go. We help with the setup on a short call if you want.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'Book a setup call', href: '#' },
        actions,
        class: className,
        ...restProps
    }: CtaSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-split"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="flex flex-col gap-8 rounded-3xl border bg-card p-8 text-card-foreground sm:p-12 lg:flex-row lg:items-center lg:justify-between"
    >
        <div class="max-w-xl">
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading
                as="h2"
                class="mb-0 text-[clamp(1.625rem,1.4rem+1vw,2.25rem)]/[1.15]"
            >
                {title}
            </Heading>
            {#if description}
                <p class="mt-3 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        <div class="flex shrink-0 flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
