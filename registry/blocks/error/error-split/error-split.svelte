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

        <Heading as="h1" class="mb-0">
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button size="lg" href={primary.href}>
                    {primary.label}
                </Button>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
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
                class="group/tiles mx-auto grid aspect-square max-w-md grid-cols-3 grid-rows-3 gap-2"
            >
                {#each { length: 9 }, i (i)}
                    {#if i === 5}
                        <div
                            class="z-1 grid rounded-[calc(var(--radius)*1.75)] border-2 border-dashed border-foreground/25"
                        >
                            <span
                                class="-m-0.5 grid translate-x-1/4 translate-y-1/3 max-sm:translate-x-0 rotate-12 cursor-default place-items-center rounded-[inherit] bg-primary font-heading text-3xl font-semibold text-primary-foreground tabular-nums transition-[translate,rotate] duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tiles:translate-0 group-hover/tiles:rotate-0 motion-reduce:transition-none motion-safe:starting:translate-0 motion-safe:starting:rotate-0 sm:text-4xl"
                            >
                                {status}
                            </span>
                        </div>
                    {:else}
                        <div
                            class="rounded-[calc(var(--radius)*1.75)] bg-muted"
                        ></div>
                    {/if}
                {/each}
            </div>
        {/if}
    </div>
</section>
