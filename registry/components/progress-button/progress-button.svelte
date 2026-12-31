<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { ButtonProps } from '@/components/ui/button';

    export type ProgressButtonStatus = 'idle' | 'working' | 'done';

    export type ProgressButtonProps = ButtonProps & {
        status?: ProgressButtonStatus;
        value?: number;
        working?: Snippet;
        done?: Snippet;
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        status = 'idle',
        value,
        working,
        done,
        class: className,
        children,
        ...restProps
    }: ProgressButtonProps = $props();

    const layer =
        'col-start-1 row-start-1 inline-flex items-center justify-center gap-[inherit] transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:transition-[opacity]';
</script>

<Button
    bind:ref
    data-tlxk="progress-button"
    data-status={status}
    data-indeterminate={status === 'working' && value === undefined
        ? ''
        : undefined}
    aria-busy={status === 'working'}
    style="--progress: {status === 'done'
        ? 100
        : status === 'working'
          ? Math.min(Math.max(value ?? 90, 0), 100)
          : 0}%"
    {...restProps}
    class={cn(
        "group/progress relative isolate grid overflow-clip before:absolute before:inset-0 before:-z-10 before:bg-current/20 before:transition-[clip-path] before:duration-200 before:ease-out before:content-[''] before:[clip-path:inset(0_calc(100%_-_var(--progress))_0_0)] data-[status=working]:before:duration-300 data-indeterminate:before:duration-[8s] data-indeterminate:before:ease-[cubic-bezier(0.23,1,0.32,1)]",
        className,
    )}
>
    <span
        data-tlxk="progress-button-idle"
        aria-hidden={status !== 'idle'}
        class={cn(
            layer,
            'group-not-data-[status=idle]/progress:-translate-y-full group-not-data-[status=idle]/progress:opacity-0',
        )}
    >
        {@render children?.()}
    </span>
    <span
        data-tlxk="progress-button-working"
        aria-hidden={status !== 'working'}
        class={cn(
            layer,
            'translate-y-full opacity-0 group-data-[status=done]/progress:-translate-y-full group-data-[status=working]/progress:translate-y-0 group-data-[status=working]/progress:opacity-100',
        )}
    >
        {@render working?.()}
    </span>
    <span
        data-tlxk="progress-button-done"
        aria-hidden={status !== 'done'}
        class={cn(
            layer,
            'translate-y-full opacity-0 group-data-[status=done]/progress:translate-y-0 group-data-[status=done]/progress:opacity-100',
        )}
    >
        {@render done?.()}
    </span>
</Button>
<span role="status" class="sr-only">
    {#if status === 'working'}
        {@render working?.()}
    {:else if status === 'done'}
        {@render done?.()}
    {/if}
</span>
