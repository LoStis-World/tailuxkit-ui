<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepperPanelProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        value: number;
        children?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getStepperContext } from './context.js';

    let {
        ref = $bindable(null),
        value,
        class: className,
        children,
        ...restProps
    }: StepperPanelProps = $props();

    const ctx = getStepperContext();
    const active = $derived(ctx.api().value === value);
</script>

<div
    bind:this={ref}
    id={ctx.panelId(value)}
    role="group"
    aria-labelledby={ctx.triggerId(value)}
    tabindex="-1"
    hidden={!active}
    data-tlxk="stepper-panel"
    data-active={active ? '' : undefined}
    {...restProps}
    class={cn(
        'rounded-lg outline-none transition-[opacity,translate] duration-300 starting:translate-y-2 starting:opacity-0 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none',
        className,
    )}
>
    {@render children?.()}
</div>
