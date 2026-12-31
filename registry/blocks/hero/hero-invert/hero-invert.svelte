<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroInvertLink = { label: string; href: string };

    export type HeroInvertProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroInvertLink;
        secondary?: HeroInvertLink | null;
        size?: number;
        actions?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { InteractiveCursor } from '@/components/interactive-cursor';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        eyebrow = 'Type foundry',
        title = 'Letters that hold their shape in any light',
        description = 'Eleven families, drawn by three people. Try every weight in your own layout before you pay for one.',
        primary = { label: 'Browse the families', href: '#' },
        secondary = { label: 'Order a specimen', href: '#' },
        size = 200,
        actions,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroInvertProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-invert"
    data-interactive-cursor-area={uid}
    {...restProps}
    class={cn(
        'flex min-h-[min(100svh,56rem)] flex-col justify-center px-4 py-20 sm:px-8 lg:px-12',
        className,
    )}
>
    {#if eyebrow}
        <p class="mb-6 text-sm font-medium text-muted-foreground">{eyebrow}</p>
    {/if}
    <Heading
        as="h1"
        data-interactive-cursor="title"
        class="mb-0 w-fit max-w-[14ch] text-[clamp(2.75rem,1rem+8vw,9rem)]/[0.95] tracking-tighter text-balance"
    >
        {title}
    </Heading>
    <div
        class="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
    >
        {#if description}
            <p class="max-w-md text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <div class="flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <InteractiveCursor
        area={uid}
        defaultSize={20}
        duration={500}
        easing="cubic-bezier(0.3, 0.3, 0.3, 1)"
        sizeDuration={800}
        scaleOnActive={[{ element: 'title', scaleMultiplier: size / 20 }]}
        class="rounded-full bg-white mix-blend-difference"
    />
</section>
