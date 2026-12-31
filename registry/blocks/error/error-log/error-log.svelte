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
    import { Button } from '@/components/ui/button';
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
        'mx-auto flex min-h-[70svh] max-w-3xl flex-col justify-center px-4 py-20 sm:px-6',
        className,
    )}
>
    <p class="text-sm font-medium text-primary">
        {statusLabel}
        {status}
    </p>
    <Heading as="h1" class="mt-3 mb-0 text-balance">{title}</Heading>
    {#if description}
        <p class="mt-4 text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    {#if lines.length}
        <dl
            data-tlxk="error-log-panel"
            class="mt-8 overflow-x-auto rounded-[calc(var(--radius)*2)] bg-neutral-950 p-6 font-mono text-neutral-300 max-sm:text-sm dark:border"
        >
            {#each lines as line, i (line.label)}
                <div
                    style:--delay="{300 + i * 160}ms"
                    class="flex gap-4 py-1.5 transition-opacity delay-(--delay) duration-500 motion-safe:starting:opacity-0"
                >
                    <dt class="w-24 shrink-0 text-neutral-400">{line.label}</dt>
                    <dd class="whitespace-nowrap text-neutral-100 select-all">
                        {line.value}
                    </dd>
                </div>
            {/each}
        </dl>
    {/if}
    <div class="mt-8 flex flex-wrap gap-3">
        {#if primary}
            <Button
                size="lg"
                href={primary.href}
                class="bg-foreground text-background hover:bg-foreground/85"
            >
                {primary.label}
            </Button>
        {/if}
        {#if secondary}
            <Button
                size="lg"
                href={secondary.href}
                class="bg-muted text-foreground hover:bg-foreground/12"
            >
                {secondary.label}
            </Button>
        {/if}
    </div>
</section>
