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
        'mx-auto flex min-h-[60svh] max-w-3xl flex-col justify-center px-4 py-20 sm:px-6',
        className,
    )}
>
    {#if status}
        <p class="text-sm font-medium text-primary">{status}</p>
    {/if}
    <Heading as="h1" class="mt-3 mb-0 text-balance">{title}</Heading>
    {#if description}
        <p class="mt-4 text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <dl
        data-tlxk="error-moved-paths"
        class="mt-10 grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] font-mono"
    >
        <div class="grid gap-1.5 bg-muted p-6">
            <dt class="font-sans font-medium">{fromLabel}</dt>
            <dd
                class="text-lg/snug break-all text-muted-foreground sm:text-xl/snug"
            >
                <s
                    class="bg-linear-to-r from-current to-current bg-size-[100%_2px] bg-position-[0_55%] bg-no-repeat no-underline transition-[background-size] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:bg-size-[0%_2px]"
                >
                    {from}
                </s>
            </dd>
        </div>
        <div
            class="grid gap-1.5 bg-primary p-6 text-primary-foreground transition-[clip-path] delay-500 duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:[clip-path:inset(0_100%_0_0)]"
        >
            <dt class="font-sans font-medium">{toLabel}</dt>
            <dd class="text-lg/snug font-semibold break-all sm:text-xl/snug">
                {to}
            </dd>
        </div>
    </dl>
    <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button size="lg" href={to}>
            {cta}
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                class="-me-[0.2rem]"
            >
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
        </Button>
        {#if note}
            <p class="text-muted-foreground">{note}</p>
        {/if}
    </div>
</section>
