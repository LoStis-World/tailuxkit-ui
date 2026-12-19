<script lang="ts" module>
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepperPreviousProps = WithElementRef<HTMLButtonAttributes>;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getStepperContext } from './context.js';

    let {
        ref = $bindable(null),
        disabled,
        class: className,
        children,
        onclick,
        ...restProps
    }: StepperPreviousProps = $props();

    const ctx = getStepperContext();
    const api = $derived(ctx.api());
</script>

<button
    bind:this={ref}
    type="button"
    disabled={disabled ?? api.isFirst}
    data-tlxk="stepper-previous"
    {...restProps}
    onclick={(event) => {
        onclick?.(event);

        if (!event.defaultPrevented) {
            api.previous();
        }
    }}
    class={cn(
        'inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50',
        className,
    )}
>
    {#if children}
        {@render children()}
    {:else}
        Back
    {/if}
</button>
