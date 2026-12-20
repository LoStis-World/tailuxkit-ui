<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorContourProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        primary?: ErrorLink;
        secondary?: ErrorLink | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { ContourText } from '@/components/contour-text';

    let {
        ref = $bindable(null),
        status = 404,
        title = 'This page is off the map',
        description = 'The address leads nowhere. The page may have moved to a new place, or the link has a typo.',
        primary = { label: 'Back to home', href: '/' },
        secondary = { label: 'Contact support', href: '#' },
        actions,
        class: className,
        ...restProps
    }: ErrorContourProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-contour"
    {...restProps}
    class={cn('overflow-x-clip px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16"
    >
        {#if status}
            <p
                aria-hidden="true"
                class="@container cursor-default font-heading leading-none font-bold tracking-tighter tabular-nums"
            >
                <ContourText
                    text={String(status)}
                    class="text-[min(38cqi,14rem)]"
                />
            </p>
        {/if}

        <div>
            <Heading
                as="h1"
                display
                class="mb-0 text-[clamp(2rem,1.6rem+2vw,3.25rem)]/[1.05] text-balance"
            >
                {title}
            </Heading>

            {#if description}
                <p
                    class="mt-5 max-w-lg text-lg text-pretty text-muted-foreground"
                >
                    {description}
                </p>
            {/if}

            <div class="mt-10 flex flex-wrap gap-3">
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
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>
    </div>
</section>
