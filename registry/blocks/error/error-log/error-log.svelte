<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLogLine = { label: string; value: string };

    export type ErrorLogProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        status?: number | string;
        statusLabel?: string;
        title?: string;
        description?: string;
        lines?: ErrorLogLine[];
        primary?: { label: string; href: string } | null;
        secondary?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        status = 500,
        statusLabel = 'Error',
        title = 'Something broke on our side',
        description = 'It is not you. The team has been told. If you write to support, send the request ID below so we can find what happened.',
        lines = [
            { label: 'status', value: '500 Internal Server Error' },
            { label: 'request', value: 'req_7f3a9c21e4' },
            { label: 'time', value: '2026-12-07 14:32:08 UTC' },
            { label: 'region', value: 'eu-west' },
        ],
        primary = { label: 'Try again', href: '' },
        secondary = { label: 'Contact support', href: '#' },
        class: className,
        ...restProps
    }: ErrorLogProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-log"
    {...restProps}
    class={cn(
        'mx-auto flex min-h-[70svh] max-w-2xl flex-col justify-center px-4 py-16 sm:px-6',
        className,
    )}
>
    <p class="text-sm text-muted-foreground">
        {statusLabel}
        {status}
    </p>
    <Heading as="h1" class="mt-3 mb-0 text-balance">{title}</Heading>
    {#if description}
        <p class="mt-4 text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    {#if lines.length}
        <dl
            data-tlxk="error-log-panel"
            class="mt-8 overflow-x-auto rounded-[calc(var(--radius)*2)] bg-neutral-950 p-5 dark:border font-mono text-sm text-neutral-300"
        >
            {#each lines as line (line.label)}
                <div class="flex gap-4 py-0.5">
                    <dt class="w-20 shrink-0 text-neutral-400">{line.label}</dt>
                    <dd class="whitespace-nowrap text-neutral-100 select-all">
                        {line.value}
                    </dd>
                </div>
            {/each}
        </dl>
    {/if}
    <div class="mt-8 flex flex-wrap gap-3">
        {#if primary}
            <a
                href={primary.href}
                class="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background outline-none hover:bg-foreground/85 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {primary.label}
            </a>
        {/if}
        {#if secondary}
            <a
                href={secondary.href}
                class="rounded-full border px-5 py-2.5 text-sm font-semibold outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {secondary.label}
            </a>
        {/if}
    </div>
</section>
