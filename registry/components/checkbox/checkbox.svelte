<script lang="ts" module>
    import { tv, type VariantProps } from 'tailwind-variants';
    import type { HTMLInputAttributes } from 'svelte/elements';

    export const checkboxStyles = tv({
        base: [
            'peer relative size-5 shrink-0 cursor-pointer appearance-none rounded-[min(calc(var(--radius)*0.6),0.5rem)] border-[1.5px] border-muted-foreground/80 inset-ring-0 inset-ring-primary text-primary-foreground outline-none transition-[background-color,border-color,box-shadow,scale] duration-200 ease-[cubic-bezier(0.3,0.6,0.2,1)] group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 not-disabled:hover:border-primary not-disabled:hover:not-checked:not-indeterminate:bg-primary/10 not-disabled:active:scale-90 checked:border-primary checked:bg-primary checked:inset-ring-[0.625rem] checked:duration-500 indeterminate:border-primary indeterminate:bg-primary indeterminate:inset-ring-[0.625rem] indeterminate:duration-500 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 motion-reduce:transition-none dark:aria-invalid:ring-destructive/40 forced-colors:appearance-auto',
            'before:absolute before:inset-0 before:m-auto before:size-3.5 before:bg-current before:mask-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%273%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27M5%2012.5l4.7%204.7L19%207.3%27/%3E%3C/svg%3E")] before:mask-contain before:mask-no-repeat before:transition-[clip-path,scale,rotate] before:duration-150 before:[clip-path:inset(0_100%_0_0)] checked:before:delay-75 checked:before:duration-400 checked:before:ease-[cubic-bezier(0.3,0.6,0.2,1)] checked:before:[clip-path:inset(0)] indeterminate:before:mask-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%273%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27M5%2012h14%27/%3E%3C/svg%3E")] indeterminate:before:delay-75 indeterminate:before:duration-400 indeterminate:before:[clip-path:inset(0)] motion-reduce:before:transition-none forced-colors:before:hidden',
        ],
        variants: {
            variant: {
                default: '',
                circle: 'rounded-full before:size-3',
                draw: 'text-primary checked:border-muted-foreground/80 checked:bg-transparent checked:inset-ring-0 indeterminate:border-muted-foreground/80 indeterminate:bg-transparent indeterminate:inset-ring-0 checked:before:-top-2 checked:before:-right-2 checked:before:bottom-0 checked:before:left-0 checked:before:m-0 checked:before:size-auto checked:before:mask-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%3E%3Cpath%20d=%27M3%2012.6c2%20.7%203.7%202.6%205.1%205.2C11.4%2011.6%2016%206%2022%202c-5.20%205.900-9.30%2012.300-12.10%2019.500-.5%201.200-1.90%201.200-2.40%200C6%2018.30%204.40%2015.80%202.20%2014.100c-.8-.6-.2-1.800.8-1.500z%27/%3E%3C/svg%3E")]',
                pop: 'duration-[calc(300ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] not-disabled:active:scale-80 before:scale-0 before:-rotate-45 before:duration-[calc(400ms*var(--motion-tempo,1))] before:ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] before:[clip-path:none] checked:before:scale-100 checked:before:rotate-0 checked:before:duration-[calc(400ms*var(--motion-tempo,1))] checked:before:ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] checked:before:[clip-path:none] indeterminate:before:scale-100 indeterminate:before:rotate-0 indeterminate:before:[clip-path:none]',
                plus: 'before:mask-none before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] before:[clip-path:polygon(43%_14%,57%_14%,57%_43%,86%_43%,86%_57%,57%_57%,57%_86%,43%_86%,43%_57%,14%_57%,14%_43%,43%_43%)] not-checked:not-indeterminate:text-muted-foreground not-disabled:hover:not-checked:not-indeterminate:text-primary checked:before:delay-0 checked:before:duration-500 checked:before:ease-[cubic-bezier(0.22,1,0.36,1)] checked:before:[clip-path:polygon(41%_65%,41%_65%,41%_65%,79%_23%,89%_33%,41%_85%,41%_85%,41%_85%,41%_85%,13%_57%,23%_47%,41%_65%)] indeterminate:before:mask-none indeterminate:before:delay-0 indeterminate:before:[clip-path:polygon(43%_43%,57%_43%,57%_43%,86%_43%,86%_57%,57%_57%,57%_57%,43%_57%,43%_57%,14%_57%,14%_43%,43%_43%)]',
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
