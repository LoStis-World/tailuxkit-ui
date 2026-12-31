<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import { tv, type VariantProps } from 'tailwind-variants';
    import type { HTMLFieldsetAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type SegmentedOption = {
        value: string;
        label: string;
        disabled?: boolean;
    };

    export const segmentedControl = tv({
        slots: {
            root: 'group/segment relative inline-grid min-w-0 auto-cols-fr grid-flow-col rounded-full bg-muted p-1 text-muted-foreground [&:has(>label:nth-of-type(2)>input:checked)]:[--segment-index:1] [&:has(>label:nth-of-type(3)>input:checked)]:[--segment-index:2] [&:has(>label:nth-of-type(4)>input:checked)]:[--segment-index:3] [&:has(>label:nth-of-type(5)>input:checked)]:[--segment-index:4] [&:has(>label:nth-of-type(6)>input:checked)]:[--segment-index:5] [&:has(>label:nth-of-type(7)>input:checked)]:[--segment-index:6] [&:has(>label:nth-of-type(8)>input:checked)]:[--segment-index:7]',
            indicator:
                'pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/var(--segment-count))] translate-x-[calc(100%*var(--segment-index,0))] rounded-full bg-background opacity-0 shadow-sm ring-1 ring-foreground/5 group-has-checked/segment:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))]',
            option: 'relative z-1 flex cursor-pointer items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors select-none hover:text-foreground has-checked:text-foreground has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
        },
        variants: {
            size: {
                sm: { option: 'h-7 px-3 text-xs' },
                md: { option: 'h-8 px-4 text-sm' },
                lg: { option: 'h-10 px-5 text-base' },
            },
        },
        defaultVariants: { size: 'md' },
    });

    export type SegmentedControlSize = VariantProps<
        typeof segmentedControl
    >['size'];

    export type SegmentedControlProps = WithElementRef<
        Omit<HTMLFieldsetAttributes, 'children'>
    > & {
        options: SegmentedOption[];
        value?: string;
        name?: string;
        label: string;
        size?: SegmentedControlSize;
        item?: Snippet<[SegmentedOption]>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        options,
        value = $bindable(),
        name = `segment-${uid}`,
        label,
        size = 'md',
        item,
        class: className,
        ...restProps
    }: SegmentedControlProps = $props();

    const styles = $derived(segmentedControl({ size }));
</script>

<fieldset
    bind:this={ref}
    data-tlxk="segmented-control"
    {...restProps}
    style:--segment-count={options.length}
    class={cn(styles.root(), className)}
>
    <legend class="sr-only">{label}</legend>
    <span aria-hidden="true" class={styles.indicator()}></span>
    {#each options as option (option.value)}
        <label title={item ? option.label : undefined} class={styles.option()}>
            <input
                type="radio"
                class="sr-only"
                {name}
                value={option.value}
                disabled={option.disabled}
                bind:group={value}
            />
            {#if item}
                {@render item(option)}
                <span class="sr-only">{option.label}</span>
            {:else}
                {option.label}
            {/if}
        </label>
    {/each}
</fieldset>
