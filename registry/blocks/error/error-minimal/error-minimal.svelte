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
        'mx-auto flex min-h-[50svh] max-w-2xl flex-col justify-center px-4 py-16 sm:px-6',
        className,
    )}
>
    <div class="flex items-center gap-6">
        {#if status}
            <p
                class="relative pe-6 font-heading text-5xl font-semibold tracking-tight tabular-nums after:absolute after:inset-y-0 after:right-0 after:w-0.5 after:bg-primary after:transition-[scale] after:duration-900 after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:after:starting:scale-y-0"
            >
                {status}
            </p>
        {/if}
        <div>
            <Heading as="h1" class="mb-0 text-xl/snug font-semibold">
                {title}
            </Heading>
            {#if description}
                <p class="mt-0.5 text-muted-foreground">{description}</p>
            {/if}
        </div>
    </div>

    {#if actions}
        <div class="mt-8 flex flex-wrap gap-3">{@render actions()}</div>
    {:else if primary}
        <a
            href={primary.href}
            class="group/link mt-10 inline-flex items-center gap-2 self-start rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="size-4 fill-none stroke-current stroke-[1.5] transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:-translate-x-1 motion-reduce:transition-none"
            >
                <path d="M13 8H3M7 4 3 8l4 4" />
            </svg>
            {primary.label}
        </a>
    {/if}
</section>
