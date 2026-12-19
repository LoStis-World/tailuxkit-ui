<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import { tv } from 'tailwind-variants';
    import type { VariantProps } from 'tailwind-variants';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export const headingLabel = tv({
        base: 'mb-[0.5em] font-sans tracking-[0.125em] uppercase block',
        variants: {
            size: {
                auto: 'text-[clamp(0.6875rem,0.25em,1.5rem)]',
                xs: 'text-[0.6875rem]',
                sm: 'text-xs',
                md: 'text-sm',
            },
            variant: {
                default: 'text-muted-foreground',
                background:
                    'w-fit bg-primary py-0.5 px-1 text-primary-foreground',
                accent: 'relative pl-2 text-current text-shadow-background before:absolute before:-top-[0.25em] before:left-0 before:-z-1 before:h-[calc(100%+0.5em)] before:w-8 before:bg-primary',
                'accent-circle':
                    'flex items-center gap-2 text-muted-foreground before:size-[0.5em] before:rounded-full before:bg-primary',
                'accent-square':
                    'flex items-center gap-2 text-muted-foreground before:size-[0.5em] before:bg-primary',
                'accent-diamond':
                    'flex items-center gap-2 text-muted-foreground before:size-[0.5em] before:rotate-45 before:bg-primary',
                'accent-line-before':
                    'flex items-center gap-2 text-muted-foreground before:h-0.5 before:w-6 before:bg-primary',
                'accent-line-after':
                    'flex items-center gap-2 text-muted-foreground after:block after:h-0.5 after:flex-1 after:bg-primary',
                pill: 'w-fit rounded-full border px-3 py-1 font-medium tracking-normal text-muted-foreground normal-case',
                border: 'border-l-2 border-primary text-muted-foreground pl-2',
            },
        },
        defaultVariants: { size: 'auto', variant: 'default' },
    });

    export type HeadingLabelSize = VariantProps<typeof headingLabel>['size'];
    export type HeadingLabelVariant = VariantProps<
        typeof headingLabel
    >['variant'];
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        size = 'auto',
        variant = 'default',
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLSpanElement>> & {
        size?: HeadingLabelSize;
        variant?: HeadingLabelVariant;
        children: Snippet;
    } = $props();
</script>

<span
    bind:this={ref}
    data-tlxk="heading-label"
    class={cn(headingLabel({ size, variant }), className)}
    {...restProps}
>
    {@render children()}
</span>
