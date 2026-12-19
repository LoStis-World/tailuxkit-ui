<script lang="ts" module>
    import type { SVGAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type SuccessCheckProps = WithElementRef<
        SVGAttributes<SVGSVGElement>,
        SVGSVGElement
    > & {
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        label = 'Done',
        class: className,
        ...restProps
    }: SuccessCheckProps = $props();
</script>

<svg
    bind:this={ref}
    data-tlxk="success-check"
    viewBox="0 0 52 52"
    role="img"
    aria-label={label}
    fill="none"
    stroke="currentColor"
    stroke-width="2.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    {...restProps}
    class={cn('size-12 shrink-0 text-primary', className)}
>
    <circle
        data-tlxk="success-check-disc"
        cx="26"
        cy="26"
        r="24"
        stroke="none"
        fill="currentColor"
        class="origin-center opacity-12 transition-[opacity,scale] delay-500 duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none starting:scale-50 starting:opacity-0"
    />
    <circle
        data-tlxk="success-check-ring"
        cx="26"
        cy="26"
        r="24"
        pathLength="1"
        class="origin-center -rotate-90 [stroke-dasharray:1] [stroke-dashoffset:0] transition-[stroke-dashoffset] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none starting:[stroke-dashoffset:1]"
    />
    <path
        data-tlxk="success-check-mark"
        d="M16 27.5l6.5 6.5L37 19"
        pathLength="1"
        class="[stroke-dasharray:1] [stroke-dashoffset:0] transition-[stroke-dashoffset] delay-350 duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none starting:[stroke-dashoffset:1]"
    />
</svg>
