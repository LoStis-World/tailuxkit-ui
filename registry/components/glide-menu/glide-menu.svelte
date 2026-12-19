<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GlideMenuOption = {
        value: string;
        label: string;
        disabled?: boolean;
    };

    export type GlideMenuProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        options: GlideMenuOption[];
        value?: string;
        highlight?: string;
        label: string;
        name?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        options,
        value = $bindable(options[0]?.value),
        highlight = $bindable(value),
        label,
        name,
        class: className,
        ...restProps
    }: GlideMenuProps = $props();

    const uid = $props.id();

    let direction = $state<'up' | 'down'>('down');

    const indexOf = (target: string | undefined) =>
        Math.max(
            0,
            options.findIndex((option) => option.value === target),
        );

    function glideTo(target: string | undefined) {
        if (target === undefined || target === highlight) {
            return;
        }

        direction = indexOf(target) < indexOf(highlight) ? 'up' : 'down';
        highlight = target;
    }
</script>

<div
    bind:this={ref}
    role="radiogroup"
    aria-label={label}
    data-tlxk="glide-menu"
    data-direction={direction}
    {...restProps}
    style:--glide-count={options.length}
    style:--glide-index={indexOf(highlight)}
    onpointerleave={() => glideTo(value)}
    class={cn(
        'group/glide relative isolate grid min-w-0 auto-rows-fr text-sm',
        className,
    )}
>
    <span
        aria-hidden="true"
        data-tlxk="glide-menu-indicator"
        class="pointer-events-none absolute inset-x-0 top-[calc(100%/var(--glide-count)*var(--glide-index))] bottom-[calc(100%/var(--glide-count)*(var(--glide-count)-1-var(--glide-index)))] -z-10 rounded-[calc(var(--radius)*0.75)] bg-foreground/8 motion-safe:transition-[top,bottom] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)] motion-safe:group-data-[direction=down]/glide:[transition-delay:90ms,0ms] motion-safe:group-data-[direction=up]/glide:[transition-delay:0ms,90ms]"
    ></span>
    {#each options as option (option.value)}
        <label
            data-tlxk="glide-menu-item"
            onpointerenter={() => !option.disabled && glideTo(option.value)}
            class="flex cursor-pointer items-center rounded-[calc(var(--radius)*0.75)] px-3 py-1.5 text-muted-foreground transition-colors select-none hover:text-foreground has-checked:font-medium has-checked:text-foreground has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
        >
            <input
                type="radio"
                class="sr-only"
                name={name ?? uid}
                value={option.value}
                disabled={option.disabled}
                bind:group={value}
                onfocus={() => glideTo(option.value)}
            />
            <span class="truncate">{option.label}</span>
        </label>
    {/each}
</div>
