<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';

    export type LikeButtonProps = Omit<
        HTMLInputAttributes,
        'type' | 'children' | 'class' | 'checked'
    > & {
        ref?: HTMLInputElement | null;
        checked?: boolean;
        label?: string;
        count?: number;
        format?: (count: number) => string;
        iconOnly?: boolean;
        class?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        checked = $bindable(false),
        label = 'Like',
        count,
        format = String,
        iconOnly = false,
        class: className,
        ...restProps
    }: LikeButtonProps = $props();
</script>

<label
    data-tlxk="like-button"
    data-icon-only={iconOnly || undefined}
    class={cn(
        'group/like relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border bg-background px-4 text-sm font-medium text-foreground transition-colors select-none hover:bg-muted has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 has-disabled:pointer-events-none has-disabled:opacity-50 data-icon-only:px-2.5',
        className,
    )}
>
    <input
        bind:this={ref}
        bind:checked
        type="checkbox"
        aria-label={label}
        aria-describedby={count === undefined ? undefined : `${uid}-count`}
        {...restProps}
        class="absolute inset-0 cursor-pointer appearance-none rounded-[inherit] outline-none"
    />
    <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        class="pointer-events-none size-[1.35em] overflow-visible transition-[scale] duration-600 ease-[linear(0,0.6_14%,1.22_30%,1.08_40%,0.93_54%,1.03_70%,0.99_84%,1)] group-active/like:scale-70 group-active/like:duration-100 group-active/like:ease-out motion-reduce:transition-none"
    >
        <circle
            cx="12"
            cy="12"
            r="18"
            pathLength="7"
            stroke-dasharray="0 1"
            stroke-linecap="round"
            class="origin-center scale-40 stroke-(--like,oklch(0.64_0.23_17)) opacity-0 [stroke-width:5] group-has-checked/like:scale-100 group-has-checked/like:[transition:scale_600ms_cubic-bezier(0.16,1,0.3,1)_75ms,stroke-width_600ms_cubic-bezier(0.55,0,0.85,0.6)_75ms] group-has-checked/like:opacity-100 group-has-checked/like:[stroke-width:0] motion-reduce:hidden"
        />
        <circle
            cx="12"
            cy="12"
            r="14"
            pathLength="7"
            stroke-dasharray="0 1"
            stroke-dashoffset="0.5"
            stroke-linecap="round"
            class="origin-center scale-40 stroke-(--like-spark,oklch(0.78_0.16_70)) opacity-0 [stroke-width:3.5] group-has-checked/like:scale-100 group-has-checked/like:[transition:scale_500ms_cubic-bezier(0.16,1,0.3,1)_100ms,stroke-width_500ms_cubic-bezier(0.55,0,0.85,0.6)_100ms] group-has-checked/like:opacity-100 group-has-checked/like:[stroke-width:0] motion-reduce:hidden"
        />
        <path
            d="M12 21 3.9 12.9a5.4 5.4 0 0 1 7.6-7.6l.5.5.5-.5a5.4 5.4 0 0 1 7.6 7.6Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linejoin="round"
            class="transition-[stroke] duration-150 group-has-checked/like:stroke-(--like,oklch(0.64_0.23_17))"
        />
        <path
            d="M12 21 3.9 12.9a5.4 5.4 0 0 1 7.6-7.6l.5.5.5-.5a5.4 5.4 0 0 1 7.6 7.6Z"
            stroke-width="2"
            stroke-linejoin="round"
            class="origin-center scale-0 fill-(--like,oklch(0.64_0.23_17)) stroke-(--like,oklch(0.64_0.23_17)) transition-[scale] duration-150 ease-out group-has-checked/like:scale-100 group-has-checked/like:duration-700 group-has-checked/like:ease-[linear(0,0.7_12%,1.38_26%,1.12_36%,0.86_48%,1.07_64%,0.97_80%,1)] motion-reduce:transition-none"
        />
    </svg>
    {#if !iconOnly}
        <span aria-hidden="true">{label}</span>
    {/if}
    {#if count !== undefined}
        <span id="{uid}-count" class="sr-only">
            {format(count + (checked ? 1 : 0))}
        </span>
        <span
            aria-hidden="true"
            data-tlxk="like-button-count"
            class="grid overflow-clip text-muted-foreground tabular-nums *:transition-[translate] *:duration-350 *:ease-[cubic-bezier(0.23,1,0.32,1)] *:col-start-1 *:row-start-1 motion-reduce:*:transition-none"
        >
            <span class="group-has-checked/like:-translate-y-full">
                {format(count)}
            </span>
            <span class="translate-y-full group-has-checked/like:translate-y-0">
                {format(count + 1)}
            </span>
        </span>
    {/if}
</label>
