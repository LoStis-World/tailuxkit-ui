<script lang="ts" module>
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepperNextProps = WithElementRef<HTMLButtonAttributes>;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getStepperContext } from './context.js';

    let {
        ref = $bindable(null),
        type = 'button',
        disabled,
        class: className,
        children,
        onclick,
        ...restProps
    }: StepperNextProps = $props();

    const ctx = getStepperContext();
    const api = $derived(ctx.api());
</script>

<button
    bind:this={ref}
    {type}
    disabled={disabled ?? (type !== 'submit' && api.isLast)}
    data-tlxk="stepper-next"
    {...restProps}
    onclick={(event) => {
        onclick?.(event);

        if (type !== 'submit' && !event.defaultPrevented) {
            api.next();
        }
    }}
    class={cn(
        'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50',
        className,
    )}
>
    {#if children}
        {@render children()}
    {:else}
        Next
    {/if}
</button>
