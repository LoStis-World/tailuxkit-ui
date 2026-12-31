<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaLink = { label: string; href: string };

    export type CtaBannerProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: CtaLink;
        secondary?: CtaLink | null;
        actions?: Snippet;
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
        eyebrow,
        title = 'Start your first lesson in two minutes',
        description = 'Free for your first ten lessons. No card needed, cancel whenever you like.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'Talk to sales', href: '#' },
        actions,
        effect = 'none',
        class: className,
        ...restProps
    }: CtaBannerProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-banner"
    {...restProps}
    class={cn(
        'view-track mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div
        class="relative isolate flex flex-col items-center rounded-[calc(var(--radius)*3)] bg-primary px-6 py-20 text-center text-primary-foreground view-steps [--clip-from:inset(8%_5%_round_8rem)] [--view-ease:cubic-bezier(0.22,1,0.36,1)] sm:[--clip-from:inset(18%_24%_round_12rem)] [--clip-to:inset(0_round_calc(var(--radius)*3))] [--view-edge:cover] [--view-from:0.1] [--view-steps:view-clip] [--view-to:0.42] before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_70%_90%_at_50%_-30%,color-mix(in_oklab,var(--primary-foreground)_24%,transparent),transparent)] sm:px-12 sm:py-32"
    >
        {#if eyebrow}
            <p class="mb-6 text-sm font-medium">{eyebrow}</p>
        {/if}
        <Heading
            display
            as="h2"
            class="mb-0 max-w-5xl [--scale-from:0.88] [--view-steps:view-scale] view-steps text-balance text-inherit"
        >
            {title}
        </Heading>
        {#if description}
            <p class="mt-7 max-w-lg text-lg text-balance sm:text-xl">
                {description}
            </p>
        {/if}
        <div
            class="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12"
        >
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton
                    size="lg"
                    href={primary.href}
                    {effect}
                    class="bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground/60"
                >
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button
                        size="lg"
                        href={secondary.href}
                        variant="ghost"
                        class="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:ring-primary-foreground/60 dark:hover:bg-primary-foreground/10"
                    >
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
