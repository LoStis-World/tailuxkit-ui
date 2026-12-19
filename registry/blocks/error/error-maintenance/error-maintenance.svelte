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
    class={cn('mx-auto max-w-xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="flex flex-col items-center rounded-3xl border bg-card px-6 py-12 text-center text-card-foreground shadow-sm sm:px-10"
    >
        <div
            aria-hidden="true"
            class="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary"
        >
            <svg
                viewBox="0 0 24 24"
                class="size-7 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]"
            >
                <path
                    d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.4 1.4 0 0 0 2 2l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-.5-.5-2Z"
                />
            </svg>
        </div>

        {#if status}
            <p
                class="mt-6 text-sm font-medium text-muted-foreground tabular-nums"
            >
                {status}
            </p>
        {/if}

        <Heading
            as="h1"
            class="mt-2 mb-0 text-[clamp(1.75rem,1.5rem+1.25vw,2.5rem)]/[1.1]"
        >
            {title}
        </Heading>

        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">{description}</p>
        {/if}

        {#if back}
            <p
                class="mt-6 rounded-full bg-muted px-4 py-1.5 text-sm font-medium"
            >
                {backLabel}
                <time datetime={back.datetime}>{back.label}</time>
            </p>
        {/if}

        {#if actions || primary || secondary}
            <div class="mt-8 flex flex-wrap justify-center gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    {#if primary}
                        <Button href={primary.href} variant="outline">
                            {primary.label}
                        </Button>
                    {/if}
                    {#if secondary}
                        <Button href={secondary.href} variant="ghost">
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        {/if}
    </div>
</section>
