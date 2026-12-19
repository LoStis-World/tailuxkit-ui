<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorMinimalProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        primary?: ErrorLink | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        status = 404,
        title = 'Page not found',
        description = 'This page does not exist.',
        primary = { label: 'Back to home', href: '/' },
        actions,
        class: className,
        ...restProps
    }: ErrorMinimalProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-minimal"
    {...restProps}
    class={cn(
        'mx-auto flex min-h-[50svh] max-w-xl flex-col justify-center px-4 py-16 sm:px-6',
        className,
    )}
>
    <div class="flex items-center gap-5">
        {#if status}
            <p class="border-r pr-5 text-2xl font-semibold tabular-nums">
                {status}
            </p>
        {/if}
        <div>
            <Heading as="h1" class="mb-0 text-base font-semibold">
                {title}
            </Heading>
            {#if description}
                <p class="text-sm text-muted-foreground">{description}</p>
            {/if}
        </div>
    </div>

    {#if actions}
        <div class="mt-8 flex flex-wrap gap-3">{@render actions()}</div>
    {:else if primary}
        <a
            href={primary.href}
            class="mt-8 inline-flex items-center gap-1.5 self-start rounded-sm text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="size-4 fill-none stroke-current stroke-[1.5]"
            >
                <path d="M13 8H3M7 4 3 8l4 4" />
            </svg>
            {primary.label}
        </a>
    {/if}
</section>
