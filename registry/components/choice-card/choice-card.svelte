<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ChoiceCardProps = WithElementRef<
        Omit<
            HTMLInputAttributes,
            'type' | 'children' | 'class' | 'group' | 'checked'
        >,
        HTMLInputElement
    > & {
        type?: 'radio' | 'checkbox';
        position?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
        group?: string;
        checked?: boolean;
        class?: string;
        children?: Snippet;
    };
</script>

<script lang="ts">
    import * as Field from '@/components/ui/field';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        group = $bindable(),
        checked = $bindable(false),
        type = 'radio',
        position = 'top-start',
        class: className,
        children,
        ...restProps
    }: ChoiceCardProps = $props();
</script>

<Field.Label
    data-tlxk="choice-card"
    data-position={position}
    class={cn(
        '[--choice-c:calc(var(--choice-r)*1.4142)] [--choice-check:1.25em] [--choice-gap:0.25em] [--choice-inset:calc(var(--choice-c)-var(--choice-check)/2-1px)] [--choice-ox:0%] [--choice-oy:0%] [--choice-r:calc(var(--choice-check)/2+var(--choice-gap))] [--choice-sx:1] [--choice-sy:1]',
        'data-[position$=end]:[--choice-ox:100%] data-[position$=end]:[--choice-sx:-1] data-[position^=bottom]:[--choice-oy:100%] data-[position^=bottom]:[--choice-sy:-1] rtl:[--choice-ox:100%] rtl:[--choice-sx:-1] rtl:data-[position$=end]:[--choice-ox:0%] rtl:data-[position$=end]:[--choice-sx:1]',
        '[border-shape:polygon(round_var(--choice-r),var(--choice-ox)_calc(var(--choice-oy)_+_var(--choice-sy)_*_var(--choice-c)),calc(var(--choice-ox)_+_var(--choice-sx)_*_var(--choice-c))_calc(var(--choice-oy)_+_var(--choice-sy)_*_var(--choice-c)_*_2),calc(var(--choice-ox)_+_var(--choice-sx)_*_var(--choice-c)_*_2)_calc(var(--choice-oy)_+_var(--choice-sy)_*_var(--choice-c)),calc(var(--choice-ox)_+_var(--choice-sx)_*_var(--choice-c))_var(--choice-oy),calc(var(--choice-ox)_+_var(--choice-sx)_*_100%)_var(--choice-oy),calc(var(--choice-ox)_+_var(--choice-sx)_*_100%)_calc(var(--choice-oy)_+_var(--choice-sy)_*_100%),var(--choice-ox)_calc(var(--choice-oy)_+_var(--choice-sy)_*_100%))]',
        'group/choice relative cursor-pointer font-normal select-auto has-checked:border-primary/30 has-checked:bg-primary/5 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-primary/5 has-disabled:cursor-not-allowed has-disabled:opacity-50 *:data-[slot=field]:pt-[calc(var(--choice-c)*2+0.25em)] data-[position^=bottom]:*:data-[slot=field]:pt-4 data-[position^=bottom]:*:data-[slot=field]:pb-[calc(var(--choice-c)*2+0.25em)] dark:has-checked:border-primary/20 dark:has-checked:bg-primary/10',
        className,
    )}
>
    {#if type === 'checkbox'}
        <input
            bind:this={ref}
            bind:checked
            type="checkbox"
            class="sr-only"
            {...restProps}
        />
    {:else}
        <input
            bind:this={ref}
            bind:group
            type="radio"
            class="sr-only"
            {...restProps}
        />
    {/if}
    <span
        data-tlxk="choice-card-check"
        aria-hidden="true"
        class="absolute start-(--choice-inset) top-(--choice-inset) grid size-(--choice-check) group-data-[position$=end]/choice:start-auto group-data-[position$=end]/choice:end-(--choice-inset) group-data-[position^=bottom]/choice:top-auto group-data-[position^=bottom]/choice:bottom-(--choice-inset) place-items-center rounded-full border-2 border-muted-foreground/70 bg-background text-primary-foreground transition-colors group-has-checked/choice:border-primary group-has-checked/choice:bg-primary"
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="3.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-[70%] scale-50 opacity-0 transition-[scale,opacity] duration-[calc(200ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] group-has-checked/choice:scale-100 group-has-checked/choice:opacity-100 motion-reduce:transition-none"
        >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
    </span>
    <Field.Field>
        {@render children?.()}
    </Field.Field>
</Field.Label>
