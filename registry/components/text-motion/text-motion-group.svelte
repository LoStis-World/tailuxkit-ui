<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import { animateTexts, type TextMotionParts } from './animate-texts.js';

    export type TextMotionGroupProps = Omit<
        WithElementRef<HTMLAttributes<HTMLDivElement>>,
        'title'
    > &
        TextMotionParts;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        title,
        headings,
        text,
        class: className,
        children,
        ...restProps
    }: TextMotionGroupProps = $props();
</script>

<div
    bind:this={ref}
    {@attach animateTexts({ title, headings, text })}
    data-tlxk="text-motion-group"
    data-title={title}
    data-headings={headings}
    data-text={text}
    {...restProps}
    class={cn('contents', className)}
>
    {@render children?.()}
</div>
