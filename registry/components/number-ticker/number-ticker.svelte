<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type NumberTickerProps = WithElementRef<
        Omit<HTMLAttributes<HTMLSpanElement>, 'children'>
    > & {
        value: number;
        variant?: 'count' | 'roll';
        from?: number;
        trigger?: 'in-view' | 'load';
        duration?: number;
        prefix?: string;
        suffix?: string;
        decimals?: number;
        locale?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import Digits from './number-ticker-digits.svelte';

    let {
        ref = $bindable(null),
        value,
        variant = 'count',
        from = 0,
        trigger = 'in-view',
        duration = variant === 'roll' ? 600 : 1600,
        prefix = '',
        suffix = '',
        decimals = 0,
        locale = 'en-US',
        class: className,
        ...restProps
    }: NumberTickerProps = $props();

    const text = $derived(
        variant === 'roll'
            ? new Intl.NumberFormat(locale, {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals,
              }).format(value)
            : Math.round(value),
    );
</script>

<span
    bind:this={ref}
    data-tlxk="number-ticker"
    data-variant={variant}
    {...restProps}
    style:--number-ticker-duration="{duration}ms"
    class={cn('tabular-nums', className)}
>
    <span aria-hidden="true" class={[variant === 'roll' && 'inline-flex']}>
        {#if variant === 'roll'}
            {prefix}<Digits {value} {decimals} {locale} />{suffix}
        {:else}
            {prefix}<span
                style:--number-ticker-from={Math.round(from)}
                style:--number-ticker-to={Math.round(value)}
                class={cn(
                    'number-ticker',
                    trigger === 'in-view' && 'number-ticker-in-view',
                )}
            ></span>{suffix}
        {/if}
    </span>
    <span class="sr-only">{prefix}{text}{suffix}</span>
</span>
