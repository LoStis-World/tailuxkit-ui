<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorMovedProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        from?: string;
        to?: string;
        fromLabel?: string;
        toLabel?: string;
        cta?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        status = 301,
        title = 'This page has moved',
        description = 'Help articles now live in one place, so links from before March point here.',
        from = '/support/sharing-albums',
        to = '/help/albums/share',
        fromLabel = 'Old address',
        toLabel = 'New address',
        cta = 'Go to the new page',
        note = 'If you saved the old link, update your bookmark.',
        class: className,
        ...restProps
    }: ErrorMovedProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-moved"
    {...restProps}
    class={cn(
        'mx-auto flex min-h-[60svh] max-w-2xl flex-col justify-center px-4 py-20 sm:px-6',
        className,
    )}
>
    {#if status}
        <p class="text-sm font-medium text-primary">{status}</p>
    {/if}
    <Heading as="h1" class="mt-3 mb-0 text-balance">{title}</Heading>
    {#if description}
        <p class="mt-4 text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <dl
        data-tlxk="error-moved-paths"
        class="mt-8 grid gap-3 rounded-[calc(var(--radius)*2.5)] border bg-card p-5 font-mono text-sm text-card-foreground"
    >
        <div class="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt class="font-sans text-muted-foreground">{fromLabel}</dt>
            <dd class="break-all text-muted-foreground line-through">{from}</dd>
        </div>
        <div class="grid gap-1 border-t pt-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt class="font-sans text-muted-foreground">{toLabel}</dt>
            <dd class="break-all font-medium">{to}</dd>
        </div>
    </dl>
    <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button href={to} size="lg">
            {cta}
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
        </Button>
        {#if note}
            <p class="text-sm text-muted-foreground">{note}</p>
        {/if}
    </div>
</section>
