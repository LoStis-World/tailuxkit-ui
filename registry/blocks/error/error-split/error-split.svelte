<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorSplitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        statusLabel?: string;
        title?: string;
        description?: string;
        primary?: ErrorLink;
        secondary?: ErrorLink | null;
        actions?: Snippet;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        status = 404,
        statusLabel = 'Error',
        title = 'This page took a wrong turn',
        description = 'The link may be old, or the page has moved. The home page is a good place to start again.',
        primary = { label: 'Back to home', href: '/' },
        secondary = { label: 'Contact support', href: '#' },
        actions,
        media,
        class: className,
        ...restProps
    }: ErrorSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-16',
        className,
    )}
>
    <div class="flex flex-col items-start">
        {#if status}
            <p class="mb-5 text-sm font-medium text-primary">
                {statusLabel}
                {status}
            </p>
        {/if}

        <Heading
            as="h1"
            display
            class="mb-0 text-[clamp(2.25rem,1.75rem+2.5vw,3.75rem)]/[1.05]"
        >
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap gap-3">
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

    <div>
        {#if media}
            {@render media()}
        {:else}
            <div
                aria-hidden="true"
                class="mx-auto grid aspect-square max-w-sm grid-cols-3 grid-rows-3 gap-3"
            >
                {#each { length: 9 }, i (i)}
                    {#if i === 5}
                        <div
                            class="grid cursor-default place-items-center rounded-2xl border-2 border-dashed border-primary/40 text-lg font-semibold text-primary"
                        >
                            {status}
                        </div>
                    {:else}
                        <div
                            class={cn(
                                'rounded-2xl border bg-card shadow-xs',
                                i % 2 === 0 && 'bg-muted',
                            )}
                        ></div>
                    {/if}
                {/each}
            </div>
        {/if}
    </div>
</section>
