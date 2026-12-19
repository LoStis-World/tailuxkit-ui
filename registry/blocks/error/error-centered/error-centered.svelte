<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorCenteredProps = WithElementRef<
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

    let {
        ref = $bindable(null),
        status = 404,
        title = 'Page not found',
        description = 'The page you asked for does not exist or has moved. Check the address, or go back to the start.',
        primary = { label: 'Back to home', href: '/' },
        secondary = { label: 'Contact support', href: '#' },
        actions,
        class: className,
        ...restProps
    }: ErrorCenteredProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-centered"
    {...restProps}
    class={cn(
        'mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 sm:py-32',
        className,
    )}
>
    {#if status}
        <p
            class="rounded-full border bg-muted px-3 py-1 text-sm font-medium text-muted-foreground tabular-nums"
        >
            {status}
        </p>
    {/if}

    <Heading
        as="h1"
        display
        class="mt-6 mb-0 text-[clamp(2.25rem,1.75rem+2.5vw,3.5rem)]/[1.05]"
    >
        {title}
    </Heading>

    {#if description}
        <p class="mt-5 max-w-lg text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <div class="mt-10 flex flex-wrap justify-center gap-3">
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
</section>
