<script lang="ts" module>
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow,
        title = 'Start your first lesson in two minutes',
        description = 'Free for your first ten lessons. No card needed, cancel whenever you like.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'Talk to sales', href: '#' },
        actions,
        class: className,
        ...restProps
    }: CtaBannerProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-banner"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="flex flex-col items-center rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-12 sm:py-20"
    >
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium opacity-80">{eyebrow}</p>
        {/if}
        <Heading
            as="h2"
            class="mb-0 max-w-2xl text-[clamp(1.875rem,1.5rem+1.6vw,2.75rem)]/[1.1] text-inherit"
        >
            {title}
        </Heading>
        {#if description}
            <p class="mt-4 max-w-xl text-lg text-pretty opacity-85">
                {description}
            </p>
        {/if}
        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button
                    href={primary.href}
                    size="lg"
                    class="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                    {primary.label}
                </Button>
                {#if secondary}
                    <Button
                        href={secondary.href}
                        size="lg"
                        variant="ghost"
                        class="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    >
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
