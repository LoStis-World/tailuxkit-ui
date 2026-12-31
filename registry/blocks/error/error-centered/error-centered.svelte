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
        <p class="sr-only">{status}</p>
        <div aria-hidden="true" class="flex gap-1.5 perspective-midrange">
            {#each String(status) as digit, i (i)}
                <span
                    style:--delay="{i * 140}ms"
                    class="relative grid h-28 w-20 origin-top place-items-center rounded-[calc(var(--radius)*1.5)] bg-foreground font-heading text-7xl font-bold text-background tabular-nums transition-[transform,opacity] delay-(--delay) duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:inset-x-0 after:top-1/2 after:h-0.5 after:-translate-y-1/2 after:bg-background motion-safe:starting:-rotate-x-90 motion-safe:starting:opacity-0 sm:h-36 sm:w-26 sm:text-8xl"
                >
                    {digit}
                </span>
            {/each}
        </div>
    {/if}

    <Heading as="h1" class="mt-10 mb-0 text-balance">
        {title}
    </Heading>

    {#if description}
        <p class="mt-5 max-w-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <div class="mt-10 flex flex-wrap justify-center gap-3">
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
</section>
