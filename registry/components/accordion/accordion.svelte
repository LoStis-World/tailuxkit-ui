<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { type VariantProps, tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { AccordionIndicator, AccordionItemState } from './context.js';

    export const accordion = tv({
        slots: {
            root: 'flex flex-col text-foreground',
            item: 'group details-content:overflow-clip motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-(--accordion-duration)',
            trigger:
                'flex w-full cursor-pointer list-none items-center gap-3 py-4 text-left text-base font-medium outline-none select-none [&::-webkit-details-marker]:hidden focus-visible:ring-2 focus-visible:ring-ring',
            lead: 'grid size-5 shrink-0 place-items-center text-sm font-semibold text-muted-foreground tabular-nums [&_svg]:size-full',
            label: 'flex-1 leading-snug',
            indicator:
                'grid size-5 shrink-0 place-items-center text-muted-foreground',
            panel: 'grid grid-rows-[0fr] group-open:grid-rows-[1fr] motion-safe:group-data-ready:group-open:starting:grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-(--accordion-duration) motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            panelInner: 'overflow-hidden',
            content: 'pb-4 text-pretty text-muted-foreground [&>*+*]:mt-3',
        },
        variants: {
            variant: {
                divided: { item: 'border-b border-border last:border-b-0' },
                contained: {
                    root: 'overflow-hidden rounded-xl border border-border',
                    item: 'border-b border-border last:border-b-0',
                    trigger: 'px-4',
                    content: 'px-4',
                },
                separated: {
                    root: 'gap-2',
                    item: 'rounded-xl border border-border bg-card px-4 open:bg-muted/40',
                },
                plain: {},
            },
        },
        defaultVariants: { variant: 'divided' },
    });

    export type AccordionVariantProps = VariantProps<typeof accordion>;

    export type AccordionProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        type?: 'single' | 'multiple';
        variant?: AccordionVariantProps['variant'];
        duration?: number;
        indicator?: AccordionIndicator | Snippet<[AccordionItemState]>;
        indicatorSide?: 'start' | 'end';
        icon?: Snippet;
        numbered?: boolean;
        defaultOpen?: number | number[] | 'all';
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { setAccordionContext } from './context.js';

    let {
        ref = $bindable(null),
        type = 'single',
        variant = 'divided',
        duration = 300,
        indicator = 'chevron',
        indicatorSide = 'end',
        icon,
        numbered = false,
        defaultOpen,
        class: className,
        children,
        ...restProps
    }: AccordionProps = $props();

    const uid = $props.id();

    let indexCounter = 0;

    setAccordionContext({
        get variant() {
            return variant ?? 'divided';
        },
        get name() {
            return type === 'single' ? `accordion-${uid}` : undefined;
        },
        get indicator() {
            return indicator;
        },
        get indicatorSide() {
            return indicatorSide;
        },
        get icon() {
            return icon;
        },
        get numbered() {
            return numbered;
        },
        claimIndex: () => indexCounter++,
        initiallyOpen: (index) =>
            defaultOpen === 'all' ||
            (Array.isArray(defaultOpen)
                ? defaultOpen.includes(index)
                : defaultOpen === index),
    });
</script>

<div
    bind:this={ref}
    data-tlxk="accordion"
    data-variant={variant}
    style:--accordion-duration="{duration}ms"
    {...restProps}
    class={cn(accordion({ variant }).root(), className)}
>
    {@render children()}
</div>
