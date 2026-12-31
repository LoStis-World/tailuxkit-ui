<script lang="ts" module>
    import type { ComponentProps } from 'svelte';
    import { StyleContainer } from '../style-container/index.js';

    export type BentoGridItemProps = ComponentProps<typeof StyleContainer> & {
        colSpan?: number;
        rowSpan?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        colSpan,
        rowSpan,
        class: className,
        style,
        children,
        ...restProps
    }: BentoGridItemProps = $props();
</script>

<StyleContainer
    bind:ref
    data-col={colSpan}
    data-row={rowSpan}
    style={[
        colSpan && `--bento-col: ${colSpan}`,
        rowSpan && `--bento-row-span: ${rowSpan}`,
        style,
    ]
        .filter(Boolean)
        .join('; ')}
    class={cn(
        '@min-[24rem]:data-col:col-span-[min(var(--bento-col),var(--bento-cols-md,2))] @min-[24rem]:data-row:row-span-(--bento-row-span) @min-[34rem]:data-col:col-span-[min(var(--bento-col),var(--bento-cols,3))]',
        'flex min-w-0 flex-col rounded-2xl border bg-card p-6 text-card-foreground [--glow-rim-inset:-1px]',
        className,
    )}
    {...restProps}
>
    {@render children()}
</StyleContainer>
