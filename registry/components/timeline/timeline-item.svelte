<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { TimelineItemProps } from './index.js';

    let {
        ref = $bindable(null),
        date,
        datetime,
        icon,
        class: className,
        children,
        ...restProps
    }: TimelineItemProps = $props();
</script>

<li
    bind:this={ref}
    data-tlxk="timeline-item"
    {...restProps}
    class={cn(
        'group/timeline-item view-progress relative pb-10 [--view-progress-inset:50%] before:absolute before:top-(--marker) before:bottom-0 before:left-[calc(var(--marker)/2)] before:w-0.5 before:-translate-x-1/2 last:before:hidden md:group-data-[align=alternate]/timeline:odd:before:right-0 md:group-data-[align=alternate]/timeline:odd:before:left-auto md:group-data-[align=alternate]/timeline:odd:before:translate-x-1/2 md:group-data-[align=alternate]/timeline:even:before:left-0 before:bg-border after:absolute after:top-(--marker) after:bottom-0 after:left-[calc(var(--marker)/2)] after:w-0.5 after:-translate-x-1/2 last:after:hidden md:group-data-[align=alternate]/timeline:odd:after:right-0 md:group-data-[align=alternate]/timeline:odd:after:left-auto md:group-data-[align=alternate]/timeline:odd:after:translate-x-1/2 md:group-data-[align=alternate]/timeline:even:after:left-0 after:origin-top after:scale-y-(--view-progress) after:bg-primary group-not-data-fill/timeline:after:hidden pl-[calc(var(--marker)+1rem)] last:pb-0 md:group-data-[align=alternate]/timeline:w-1/2 md:group-data-[align=alternate]/timeline:odd:pr-[calc(var(--marker)/2+1.5rem)] md:group-data-[align=alternate]/timeline:odd:pl-0 md:group-data-[align=alternate]/timeline:odd:text-right md:group-data-[align=alternate]/timeline:even:ml-[50%] md:group-data-[align=alternate]/timeline:even:pl-[calc(var(--marker)/2+1.5rem)]',
        className,
    )}
>
    <span
        aria-hidden="true"
        data-dot={icon ? undefined : ''}
        class="absolute top-0 left-0 z-10 grid size-(--marker) place-items-center rounded-full border-2 border-primary bg-background text-primary md:group-data-[align=alternate]/timeline:group-odd/timeline-item:left-auto md:group-data-[align=alternate]/timeline:group-odd/timeline-item:-right-[calc(var(--marker)/2)] md:group-data-[align=alternate]/timeline:group-even/timeline-item:-left-[calc(var(--marker)/2)] [&_svg]:size-[55%] data-dot:before:size-1.5 data-dot:before:rounded-full data-dot:before:bg-current"
    >
        {@render icon?.()}
    </span>
    {#if date}
        {#if datetime}
            <time
                {datetime}
                class="mb-1 block text-sm leading-(--marker) font-medium text-muted-foreground"
            >
                {date}
            </time>
        {:else}
            <p
                class="mb-1 text-sm leading-(--marker) font-medium text-muted-foreground"
            >
                {date}
            </p>
        {/if}
    {/if}
    {@render children?.()}
</li>
