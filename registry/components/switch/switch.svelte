<script lang="ts" module>
    import { tv, type VariantProps } from 'tailwind-variants';
    import type { Snippet } from 'svelte';
    import type { HTMLInputAttributes } from 'svelte/elements';

    const motion =
        'motion-safe:transition-[translate,transform,rotate,scale,opacity,color,background-color,background-position,border-color,box-shadow,text-shadow] motion-safe:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:ease-[cubic-bezier(0.4,0,0.2,1)]';
    const motionBefore =
        'motion-safe:before:transition-[translate,transform,rotate,scale,opacity,color,background-color,background-position,border-color,box-shadow] motion-safe:before:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:before:ease-[cubic-bezier(0.4,0,0.2,1)]';
    const housing =
        'rounded-[1em] bg-(--switch-well) text-(--switch-unlit) shadow-[inset_0_0_0.25em_oklch(0_0_0/0.75)] before:absolute before:-inset-[0.12em] before:-z-1 before:rounded-[inherit] before:bg-linear-to-b before:from-(--switch-well) before:to-(--switch-metal-light)';
    const ringTrack =
        'rounded-[1em] bg-(--switch-well) text-(--switch-unlit) shadow-[inset_0_0_0_0.05em_var(--switch-metal),inset_0_0_0.25em_oklch(0_0_0/0.75)]';
    const ringThumb =
        'top-[0.15em] left-[0.15em] z-1 size-[0.7em] rounded-full border-[0.1em] border-(--switch-unlit) bg-(--switch-well) shadow-[0_0_0.15em_var(--switch-shadow)] group-has-checked/switch:border-(--switch-lit)';
    const keyRaised =
        'translate-y-0 text-(--switch-unlit) shadow-[inset_0_1px_0_var(--switch-metal-light),0_calc(var(--switch-h)*0.1)_calc(var(--switch-h)*0.12)_oklch(0_0_0/0.6)]';
    const keyPressed =
        'translate-y-px shadow-[inset_0_calc(var(--switch-h)*0.08)_calc(var(--switch-h)*0.15)_oklch(0_0_0/0.75)]';

    export const switchStyles = tv({
        slots: {
            root: 'group/switch relative inline-flex cursor-pointer items-center gap-2.5 align-middle [-webkit-tap-highlight-color:transparent] [--switch-lit:color-mix(in_oklab,var(--switch-on),white_40%)] [--switch-metal-light:oklch(0.56_0.006_286)] [--switch-metal:oklch(0.38_0.006_286)] [--switch-off:var(--muted-foreground)] [--switch-on-fg:var(--primary-foreground)] [--switch-on:var(--primary)] [--switch-shadow:oklch(0_0_0/0.45)] [--switch-track:var(--muted)] [--switch-unlit:oklch(0.72_0.01_286)] [--switch-well:oklch(0.24_0.006_286)] has-disabled:cursor-not-allowed has-disabled:opacity-50',
            input: 'peer absolute inset-0 z-3 m-0 cursor-[inherit] appearance-none opacity-0',
            track: `relative isolate h-[1em] w-[2em] shrink-0 text-(length:--switch-h) leading-none font-bold tracking-[0.04em] text-(--switch-off) uppercase group-has-focus-visible/switch:outline-2 group-has-focus-visible/switch:outline-offset-3 group-has-focus-visible/switch:outline-ring ${motion}`,
            off: `absolute inset-y-0 hidden w-1/2 place-items-center text-[0.32em] [&_svg]:size-[1.25em] ${motion}`,
            on: `absolute inset-y-0 hidden w-1/2 place-items-center text-[0.32em] [&_svg]:size-[1.25em] ${motion}`,
            thumb: `absolute grid place-items-center ${motion}`,
            thumbOff: `col-start-1 row-start-1 grid text-[0.36em] group-has-checked/switch:opacity-0 [&_svg]:size-[1.25em] ${motion}`,
            thumbOn: `col-start-1 row-start-1 grid text-[0.36em] opacity-0 group-has-checked/switch:opacity-100 [&_svg]:size-[1.25em] ${motion}`,
            label: 'text-sm',
        },
        variants: {
            variant: {
                default: {
                    track: 'w-[1.625em] rounded-[1em] bg-(--switch-track) shadow-[inset_0_0_0_0.0625em_var(--switch-off)] group-has-checked/switch:bg-(--switch-on) group-has-checked/switch:shadow-[inset_0_0_0_0_transparent]',
                    thumb: 'top-1/2 left-[0.5em] size-[0.75em] -translate-x-1/2 -translate-y-1/2 scale-[0.667] rounded-full bg-(--switch-off) text-(--switch-track) group-has-checked/switch:translate-x-[calc(-50%+0.625em)] group-has-checked/switch:scale-100 group-has-checked/switch:bg-(--switch-on-fg) group-has-checked/switch:text-(--switch-on)',
                },
                square: {
                    track: 'rounded-[0.18em] bg-(--switch-track) shadow-[inset_0_0_0_1px_var(--border)]',
                    on: 'start-0 grid text-[var(--primary-text,var(--switch-on))]',
                    off: 'end-0 grid',
                    thumb: 'top-[0.1em] left-[0.1em] z-1 h-[0.8em] w-[calc(50%-0.1em)] rounded-[0.12em] bg-(--switch-off) group-has-checked/switch:translate-x-[0.9em] group-has-checked/switch:bg-(--switch-on)',
                },
                plate: {
                    track: 'rounded-[0.38em] bg-linear-[145deg,var(--switch-well),var(--switch-metal)] text-(--switch-unlit) shadow-[inset_0_0_0.25em_var(--switch-shadow),0_0_0_1px_var(--switch-metal)]',
                    on: 'start-0 grid text-(--switch-lit)',
                    off: 'end-0 grid',
                    thumb: `top-[0.1em] left-[0.1em] z-1 h-[0.8em] w-[calc(50%-0.1em)] rounded-[0.3em] border border-(--switch-metal-light) bg-linear-to-t from-(--switch-metal) to-(--switch-metal-light) shadow-[0_1px_0.15em_var(--switch-shadow)] before:size-[0.3em] before:rounded-full before:border before:border-(--switch-metal-light) before:bg-(--switch-well) before:shadow-[inset_0_0_2px_oklch(0_0_0/0.75)] group-has-checked/switch:translate-x-[0.9em] group-has-checked/switch:before:bg-(--switch-lit) group-has-checked/switch:before:shadow-[0_0_0.3em_var(--switch-on)] ${motionBefore}`,
                },
                grip: {
                    track: housing,
                    on: 'start-0 grid text-(--switch-lit) opacity-0 text-shadow-[0_0_0.6em_var(--switch-on)] group-has-checked/switch:opacity-100',
                    off: 'end-0 grid group-has-checked/switch:opacity-0',
                    thumb: 'top-0 left-0 size-[1em] rounded-full border-[0.1em] border-(--switch-well) bg-linear-to-b from-(--switch-metal-light) to-(--switch-metal) shadow-[0_0_0.15em_var(--switch-shadow)] before:h-[42%] before:w-[36%] before:bg-[repeating-linear-gradient(90deg,var(--switch-well)_0_1.5px,transparent_1.5px_0.12em)] group-has-checked/switch:translate-x-[1em]',
                },
                glow: {
                    track: `${housing} bg-linear-to-b from-(--switch-well) via-(--switch-metal) to-(--switch-well)`,
                    on: 'top-1/2 bottom-auto inset-x-[calc(var(--switch-h)*0.28)] block h-[calc(var(--switch-h)*0.2)] w-auto -translate-y-1/2 rounded-full border border-(--switch-well) bg-(--switch-metal) text-[0px] shadow-[inset_0_0_3px_oklch(0_0_0/0.75)] group-has-checked/switch:bg-(--switch-lit) group-has-checked/switch:shadow-[inset_0_0_3px_oklch(0_0_0/0.5),0_0_calc(var(--switch-h)*0.35)_var(--switch-on)]',
                    thumb: 'top-[0.1em] left-[0.1em] z-1 h-[0.8em] w-[calc(50%-0.1em)] rounded-full bg-[radial-gradient(var(--switch-well)_1px,transparent_1px),linear-gradient(180deg,var(--switch-metal),var(--switch-metal-light),var(--switch-metal))] bg-size-[0.16em_0.16em,100%_100%] shadow-[0.08em_0_0.12em_var(--switch-shadow),-0.08em_0_0.12em_var(--switch-shadow)] group-has-checked/switch:translate-x-[0.9em]',
                },
                keys: {
                    track: 'rounded-[0.12em] bg-linear-to-b from-(--switch-metal-light) to-(--switch-well) text-(--switch-unlit) shadow-[0_0_0_0.06em_var(--switch-metal)] group-has-checked/switch:shadow-[0_0_0_0.06em_var(--switch-on),0_0_0.35em_color-mix(in_oklab,var(--switch-on)_60%,transparent)]',
                    off: `top-[calc(var(--switch-h)*0.12)] bottom-[calc(var(--switch-h)*0.12)] left-[calc(var(--switch-h)*0.1)] grid w-[calc(50%-var(--switch-h)*0.15)] rounded-[calc(var(--switch-h)*0.06)] border border-black/60 bg-(--switch-well) text-[oklch(0.92_0.004_286)] ${keyPressed} group-has-checked/switch:translate-y-0 group-has-checked/switch:text-(--switch-unlit) group-has-checked/switch:shadow-[inset_0_1px_0_var(--switch-metal-light),0_calc(var(--switch-h)*0.1)_calc(var(--switch-h)*0.12)_oklch(0_0_0/0.6)]`,
                    on: `top-[calc(var(--switch-h)*0.12)] right-[calc(var(--switch-h)*0.1)] bottom-[calc(var(--switch-h)*0.12)] grid w-[calc(50%-var(--switch-h)*0.15)] rounded-[calc(var(--switch-h)*0.06)] border border-black/60 bg-(--switch-well) ${keyRaised} group-has-checked/switch:translate-y-px group-has-checked/switch:text-(--switch-lit) group-has-checked/switch:shadow-[inset_0_calc(var(--switch-h)*0.08)_calc(var(--switch-h)*0.15)_oklch(0_0_0/0.75)]`,
                    thumb: 'hidden',
                },
                dial: {
                    off: 'top-0 bottom-auto end-0 grid h-1/2 w-[calc(var(--switch-h)*0.7)] place-items-[center_start] text-foreground group-has-checked/switch:text-muted-foreground group-has-checked/switch:opacity-45',
                    on: 'top-auto bottom-0 end-0 grid h-1/2 w-[calc(var(--switch-h)*0.7)] place-items-[center_start] text-muted-foreground opacity-45 group-has-checked/switch:text-[var(--primary-text,var(--switch-on))] group-has-checked/switch:opacity-100',
                    thumb: 'top-0 left-0 size-[1em] -rotate-18 rounded-full bg-linear-to-b from-(--switch-metal-light) to-(--switch-well) shadow-[0_0.15em_0.15em_oklch(0_0_0/0.3)] before:absolute before:inset-[0.15em] before:rounded-full before:border-t-2 before:border-t-[color-mix(in_oklab,var(--switch-metal-light),white_25%)] before:bg-linear-to-t before:from-(--switch-metal-light) before:to-(--switch-well) after:absolute after:top-1/2 after:right-[-0.2em] after:h-[0.32em] after:w-[0.3em] after:-translate-y-1/2 after:bg-(--switch-metal-light) after:[clip-path:polygon(0_0,100%_50%,0_100%)] group-has-checked/switch:rotate-18',
                },
                ring: {
                    track: ringTrack,
                    on: 'start-0 grid text-(--switch-lit)',
                    off: 'end-0 grid',
                    thumb: `${ringThumb} motion-safe:ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] group-has-checked/switch:translate-x-[1em]`,
                },
                neon: {
                    track: 'w-[1.75em] rounded-[1em] bg-(--switch-well) shadow-[-0.04em_-0.04em_0.08em_oklch(0.36_0.01_286),0.05em_0.05em_0.1em_oklch(0_0_0/0.9),inset_0.04em_0.04em_0.04em_oklch(0.36_0.01_286/0.6),inset_-0.04em_-0.04em_0.04em_oklch(0.12_0.01_286)] before:absolute before:inset-[0.09em] before:rounded-[inherit] before:shadow-[inset_-0.08em_-0.08em_0.08em_oklch(0.34_0.01_286/0.7),inset_0.05em_0.08em_0.08em_oklch(0.1_0.01_286),0.02em_0.02em_0.04em_oklch(0.34_0.01_286/0.5)] after:absolute after:-inset-[0.04em] after:rounded-[1em] after:border-[calc(0.035em+1px)] after:border-transparent after:[background:linear-gradient(90deg,var(--switch-on),var(--switch-lit))_border-box] after:[mask:linear-gradient(#000_0_0)_padding-box_exclude,linear-gradient(#000_0_0)] after:[clip-path:inset(-0.2em_100%_-0.2em_-0.2em)] after:drop-shadow-[0_0_0.08em_var(--switch-on)] motion-safe:after:transition-[clip-path] motion-safe:after:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:after:ease-[cubic-bezier(0.65,0,0.35,1)] group-has-checked/switch:after:[clip-path:inset(-0.2em)]',
                    thumb: `top-[0.14em] left-[0.14em] z-1 size-[0.72em] rounded-full bg-[oklch(0.22_0.01_286)] bg-[radial-gradient(88%_88%_at_50%_50%,oklch(0.27_0.01_286)_47%,transparent_50%),radial-gradient(88%_88%_at_47%_47%,oklch(0.82_0.01_286)_45%,transparent_50%),radial-gradient(65%_70%_at_40%_60%,oklch(0.27_0.01_286)_46%,transparent_50%)] shadow-[inset_-0.02em_-0.02em_0.02em_oklch(0.22_0.01_286),inset_-0.04em_-0.04em_0.02em_oklch(0.12_0.01_286),0.12em_0.06em_0.06em_oklch(0_0_0/0.8)] before:size-[0.22em] before:rounded-full before:border before:border-[oklch(0.36_0.01_286)] before:bg-(--switch-well) before:shadow-[inset_0_0_2px_oklch(0_0_0/0.8)] group-has-checked/switch:translate-x-[0.75em] group-has-checked/switch:before:bg-(--switch-lit) group-has-checked/switch:before:shadow-[0_0_0.25em_var(--switch-on)] ${motionBefore}`,
                },
                dimple: {
                    track: 'w-[2.2em] rounded-[1em] bg-(--switch-well) shadow-[inset_0.08em_0.08em_0.14em_oklch(0_0_0/0.8),inset_-0.06em_-0.06em_0.1em_oklch(0.36_0.006_286/0.6),0_0_0_0.04em_var(--switch-metal)]',
                    on: 'top-1/2 bottom-auto left-[10%] block h-[60%] w-[40%] -translate-y-1/2 rounded-l-full bg-linear-to-b from-(--switch-lit) via-(--switch-on) to-[color-mix(in_oklab,var(--switch-on),black_25%)] text-[0px] shadow-[inset_0_0_calc(var(--switch-h)*0.1)_calc(var(--switch-h)*0.04)_oklch(0_0_0/0.6)]',
                    off: 'top-1/2 bottom-auto right-[10%] block h-[60%] w-[40%] -translate-y-1/2 rounded-r-full bg-linear-to-b from-(--switch-metal) via-[oklch(0.2_0.006_286)] via-60% to-(--switch-well) text-[0px] shadow-[inset_0_0_calc(var(--switch-h)*0.1)_calc(var(--switch-h)*0.04)_oklch(0_0_0/0.7)]',
                    thumb: 'top-[10%] left-[5%] z-1 h-[80%] w-[55%] rounded-full bg-linear-[160deg,var(--switch-metal-light)_30%,var(--switch-metal)_75%] shadow-[0_0.04em_0.06em_oklch(0_0_0/0.7),0.08em_0.16em_0.16em_oklch(0_0_0/0.5)] before:absolute before:top-[10%] before:left-[5%] before:h-[80%] before:w-[41%] before:rounded-full before:bg-linear-[-50deg,var(--switch-metal-light)_20%,var(--switch-metal)_80%] before:shadow-[inset_1px_1px_2px_oklch(0_0_0/0.5)] after:absolute after:top-[10%] after:right-[5%] after:h-[80%] after:w-[41%] after:rounded-full after:bg-linear-[-50deg,var(--switch-metal-light)_20%,var(--switch-metal)_80%] after:shadow-[inset_1px_1px_3px_oklch(0_0_0/0.6)] group-has-checked/switch:translate-x-[0.77em]',
                },
            },
            size: {
                sm: { root: '[--switch-h:1.5rem]' },
                md: { root: '[--switch-h:2rem]' },
                lg: { root: '[--switch-h:2.5rem]' },
            },
            content: {
                none: {},
                text: {},
                icon: {},
            },
        },
        compoundVariants: [
            {
                variant: 'default',
                content: 'icon',
                class: { thumb: 'scale-100' },
            },
        ],
        defaultVariants: { variant: 'default', size: 'md', content: 'none' },
    });

    type SwitchStyleProps = VariantProps<typeof switchStyles>;

    export type SwitchVariant = NonNullable<SwitchStyleProps['variant']>;

    export type SwitchSize = NonNullable<SwitchStyleProps['size']>;

    export type SwitchContent = NonNullable<SwitchStyleProps['content']>;

    export type SwitchProps = Omit<
        HTMLInputAttributes,
        'type' | 'role' | 'size' | 'checked' | 'children' | 'class'
    > & {
        ref?: HTMLInputElement | null;
        checked?: boolean;
        variant?: SwitchVariant;
        size?: SwitchSize;
        content?: SwitchContent;
        onLabel?: string;
        offLabel?: string;
        onIcon?: Snippet;
        offIcon?: Snippet;
        children?: Snippet;
        class?: string;
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        checked = $bindable(false),
        variant = 'default',
        size = 'md',
        content = 'none',
        onLabel = 'On',
        offLabel = 'Off',
        onIcon,
        offIcon,
        children,
        class: className,
        ...restProps
    }: SwitchProps = $props();

    const styles = $derived(switchStyles({ variant, size, content }));
</script>

{#snippet check()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
    >
        <path d="M20 6 9 17l-5-5" />
    </svg>
{/snippet}

{#snippet cross()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
    >
        <path d="M18 6 6 18M6 6l12 12" />
    </svg>
{/snippet}

{#snippet face(state: 'on' | 'off')}
    {#if content === 'text'}
        {state === 'on' ? onLabel : offLabel}
    {:else if content === 'icon'}
        {@render (state === 'on' ? (onIcon ?? check) : (offIcon ?? cross))()}
    {/if}
{/snippet}

<label
    data-tlxk="switch"
    data-variant={variant}
    class={styles.root({ class: className })}
>
    <input
        bind:this={ref}
        bind:checked
        type="checkbox"
        role="switch"
        class={styles.input()}
        {...restProps}
    />
    <span class={styles.track()} aria-hidden="true">
        <span class={styles.off()}>{@render face('off')}</span>
        <span class={styles.on()}>{@render face('on')}</span>
        <span class={styles.thumb()}>
            {#if variant === 'default' && content === 'icon'}
                <span class={styles.thumbOff()}>{@render face('off')}</span>
                <span class={styles.thumbOn()}>{@render face('on')}</span>
            {/if}
        </span>
    </span>
    {#if children}
        <span class={styles.label()}>{@render children()}</span>
    {/if}
</label>
