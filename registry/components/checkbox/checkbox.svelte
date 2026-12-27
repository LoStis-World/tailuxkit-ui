<script lang="ts" module>
    import { tv, type VariantProps } from 'tailwind-variants';
    import type { HTMLInputAttributes } from 'svelte/elements';

    export const checkboxStyles = tv({
        base: [
            'peer relative size-4 shrink-0 cursor-pointer appearance-none rounded-[6px] border border-input text-primary-foreground outline-none transition-[color,background-color,border-color,box-shadow,scale] group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 motion-reduce:transition-none dark:not-checked:not-indeterminate:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 forced-colors:appearance-auto',
            'before:absolute before:inset-0 before:m-auto before:size-3.5 before:bg-current before:mask-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%272.5%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27M5%2012l5%205L20%207%27/%3E%3C/svg%3E")] before:mask-contain before:mask-no-repeat before:opacity-0 checked:before:opacity-100 indeterminate:before:mask-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%272.5%27%20stroke-linecap=%27round%27%3E%3Cpath%20d=%27M5%2012h14%27/%3E%3C/svg%3E")] indeterminate:before:opacity-100 motion-reduce:before:transition-none forced-colors:before:hidden',
        ],
        variants: {
            variant: {
                default: '',
                circle: 'rounded-full before:size-3',
                draw: 'before:opacity-100 before:transition-[clip-path] before:duration-300 before:ease-out before:[clip-path:inset(0_100%_0_0)] checked:before:[clip-path:inset(0)] indeterminate:before:[clip-path:inset(0)]',
                pop: 'active:scale-90 before:scale-0 before:transition-[scale,opacity] before:duration-[calc(300ms*var(--motion-tempo,1))] before:ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] checked:before:scale-100 indeterminate:before:scale-100',
            },
        },
        defaultVariants: { variant: 'default' },
    });

    export type CheckboxVariant = NonNullable<
        VariantProps<typeof checkboxStyles>['variant']
    >;

    export type CheckboxProps = Omit<
        HTMLInputAttributes,
        'type' | 'children' | 'class' | 'checked' | 'indeterminate'
    > & {
        ref?: HTMLInputElement | null;
        checked?: boolean;
        indeterminate?: boolean;
        variant?: CheckboxVariant;
        class?: string;
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        checked = $bindable(false),
        indeterminate = $bindable(false),
        variant = 'default',
        class: className,
        ...restProps
    }: CheckboxProps = $props();
</script>

<input
    bind:this={ref}
    bind:checked
    bind:indeterminate
    type="checkbox"
    data-tlxk="checkbox"
    data-variant={variant}
    class={checkboxStyles({ variant, class: className })}
    {...restProps}
/>
