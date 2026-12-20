<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorFallbackProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        error?: unknown;
        reset?: () => void;
        title?: string;
        description?: string;
        retryLabel?: string;
        details?: boolean;
    };
</script>

<script lang="ts">
    import * as Alert from '@/components/ui/alert';
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        error,
        reset,
        title = 'Something went wrong',
        description = 'This part of the page could not load. The rest still works.',
        retryLabel = 'Try again',
        details = false,
        class: className,
        ...restProps
    }: ErrorFallbackProps = $props();
</script>

<Alert.Root
    bind:ref
    variant="destructive"
    data-tlxk="error-fallback"
    {...restProps}
    class={cn('has-data-[slot=alert-action]:pr-28', className)}
>
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path
            d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0M12 9v4M12 17h.01"
        />
    </svg>
    <Alert.Title>{title}</Alert.Title>
    <Alert.Description>
        <p>{description}</p>
        {#if details && error !== undefined}
            <details data-tlxk="error-fallback-details" class="mt-2 w-full">
                <summary class="cursor-pointer">Details</summary>
                <pre
                    class="mt-1 overflow-x-auto rounded-md bg-muted p-2 font-mono text-xs whitespace-pre-wrap text-muted-foreground">{error instanceof
                    Error
                        ? error.message
                        : String(error)}</pre>
            </details>
        {/if}
    </Alert.Description>
    {#if reset}
        <Alert.Action>
            <Button size="sm" variant="outline" onclick={reset}>
                {retryLabel}
            </Button>
        </Alert.Action>
    {/if}
</Alert.Root>
