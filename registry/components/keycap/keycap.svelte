<script lang="ts" module>
    import { tv, type VariantProps } from 'tailwind-variants';

    export const keycap = tv({
        base: 'not-rich-text relative mb-(--rest) inline-flex min-w-[1.8em] translate-y-[calc(var(--rest)-var(--lift))] items-center justify-center rounded-[0.35em] px-[0.45em] py-[0.2em] align-baseline font-sans text-[0.875em] leading-none font-medium whitespace-nowrap text-(--ink) transition-[translate,box-shadow] duration-100 ease-out [--dish:oklch(from_var(--face)_calc(l_+_max(clamp(0,0.5_-_l,0.08),clamp(0,(l_-_0.565)*1000,1)*(0.08_-_0.03*var(--light))))_c_h)] [--face:var(--muted)] [--ink:oklch(from_var(--face)_clamp(0,(0.565_-_l)*1000,1)_0_0)] [--lift:var(--rest)] [--light:clamp(0,(l_-_0.65)*100,1)] [--lip:oklch(from_var(--face)_calc(l_-_0.08_-_0.02*var(--light))_calc(c*1.15)_h)] [--rest:max(1px,0.2em)] motion-reduce:transition-none active:[--lift:max(1px,0.05em)] data-pressed:[--lift:max(1px,0.05em)] [:is(a,button):active_&]:[--lift:max(1px,0.05em)]',
        variants: {
            variant: {
                classic:
                    'bg-[linear-gradient(var(--dish),var(--face))] shadow-[0_var(--lift)_0_max(1px,0.06em)_var(--lip),inset_0_max(1px,0.06em)_0_oklch(1_0_0/0.22),0_0_0_max(1px,0.06em)_var(--lip)]',
                flat: 'bg-(--face) shadow-[0_0_0_max(1px,0.06em)_var(--lip)] [--rest:0px]',
                glow: 'bg-[linear-gradient(var(--dish),var(--face))] shadow-[0_var(--lift)_0_max(1px,0.06em)_var(--lip),inset_0_max(1px,0.06em)_0_oklch(1_0_0/0.3),0_0_0_max(1px,0.06em)_var(--lip),0_0_0.6em_oklch(from_var(--face)_l_c_h/0.55),0_0_1.6em_oklch(from_var(--face)_l_c_h/0.35)] [--face:var(--primary)]',
                neon: 'bg-[oklch(from_var(--face)_0.2_calc(c*0.25)_h)] text-[oklch(from_var(--face)_max(l,0.85)_c_h)] shadow-[0_var(--lift)_0_max(1px,0.06em)_oklch(from_var(--face)_0.13_calc(c*0.25)_h),0_0_0_max(1px,0.06em)_oklch(from_var(--face)_l_c_h/0.6),inset_0_0_0.6em_oklch(from_var(--face)_l_c_h/0.2)] [--face:var(--primary)] [text-shadow:0_0_0.2em_var(--face),0_0_0.7em_var(--face)]',
                mechanical:
                    'rounded-[0.3em] px-[0.55em] py-[0.3em] bg-[radial-gradient(ellipse_90%_70%_at_50%_35%,var(--dish),var(--face)_75%)] shadow-[0_var(--lift)_0_max(1px,0.06em)_var(--lip),0_calc(var(--lift)+0.1em)_0.3em_oklch(0_0_0/0.3),inset_0_max(1px,0.06em)_0_oklch(1_0_0/0.3),inset_0_-0.1em_0_oklch(from_var(--lip)_l_c_h/0.6),0_0_0_max(1px,0.06em)_var(--lip)] [--rest:max(2px,0.32em)]',
            },
        },
        defaultVariants: {
            variant: 'classic',
        },
    });

    export type KeycapVariant = NonNullable<
        VariantProps<typeof keycap>['variant']
    >;
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import type { KeycapProps } from './index.js';

    let {
        ref = $bindable(null),
        variant = 'classic',
        color,
        listen,
        class: className,
        children,
        ...restProps
    }: KeycapProps = $props();

    function pressOnKey(key: string): Attachment<HTMLElement> {
        return (node) => {
            let stop: (() => void) | undefined;
            let cancelled = false;

            import('./keycap-listen.js').then(({ listenKey }) => {
                if (!cancelled) {
                    stop = listenKey(node, key);
                }
            });

            return () => {
                cancelled = true;
                stop?.();
            };
        };
    }
</script>

<kbd
    bind:this={ref}
    data-tlxk="keycap"
    data-variant={variant}
    style:--face={color}
    {...restProps}
    class={cn(keycap({ variant }), className)}
    {@attach listen && pressOnKey(listen)}
>
    {@render children?.()}
</kbd>
