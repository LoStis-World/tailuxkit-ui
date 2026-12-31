<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorMaintenanceTime = { label: string; datetime: string };

    export type ErrorMaintenanceProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        backLabel?: string;
        back?: ErrorMaintenanceTime | null;
        primary?: ErrorLink | null;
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
        status = 503,
        title = 'Down for maintenance',
        description = 'We are updating the site and will be back shortly. Nothing you saved is lost.',
        backLabel = 'Expected back in',
        back = { label: 'about 30 minutes', datetime: 'PT30M' },
        primary = { label: 'Check the status page', href: '#' },
        secondary = null,
        actions,
        class: className,
        ...restProps
    }: ErrorMaintenanceProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-maintenance"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-[3fr_2fr]"
    >
        <div
            class="flex flex-col items-start bg-muted p-6 sm:p-10 md:min-h-112"
        >
            {#if status}
                <p
                    class="text-sm font-medium text-[var(--primary-text,var(--primary))] tabular-nums"
                >
                    {status}
                </p>
            {/if}

            <Heading as="h1" class="mt-4 mb-0 text-balance">
                {title}
            </Heading>

            {#if description}
                <p class="mt-5 max-w-md text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}

            {#if actions || primary || secondary}
                <div class="mt-auto flex flex-wrap gap-3 pt-10">
                    {#if actions}
                        {@render actions()}
                    {:else}
                        {#if primary}
                            <Button size="lg" href={primary.href}>
                                {primary.label}
                            </Button>
                        {/if}
                        {#if secondary}
                            <Button
                                size="lg"
                                href={secondary.href}
                                variant="outline"
                            >
                                {secondary.label}
                            </Button>
                        {/if}
                    {/if}
                </div>
            {/if}
        </div>

        {#if back}
            <div
                class="relative isolate flex min-h-72 flex-col justify-between gap-10 overflow-clip bg-primary p-6 text-primary-foreground sm:p-10"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    class="absolute -right-10 -bottom-10 -z-1 size-72 origin-center fill-none stroke-current stroke-[1.25] opacity-15 transition-[rotate] duration-1600 ease-[cubic-bezier(0.22,1,0.36,1)] [stroke-linecap:round] [stroke-linejoin:round] motion-safe:starting:-rotate-60"
                >
                    <path
                        d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.4 1.4 0 0 0 2 2l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-.5-.5-2Z"
                    />
                </svg>
                <p class="font-medium">{backLabel}</p>
                <time
                    datetime={back.datetime}
                    class="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
                >
                    {back.label}
                </time>
            </div>
        {/if}
    </div>
</section>
