<script lang="ts" module>
    import { tv } from 'tailwind-variants';

    export const actionButton = tv({
        slots: {
            root: 'group/action relative isolate gap-[0.4em]',
            lead: 'inline-grid h-[1.75em] w-0 shrink-0 place-items-center -mr-[0.4em] rounded-[inherit] [corner-shape:inherit] opacity-0 transition-[translate,scale,opacity,width,margin] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            label: 'inline-grid overflow-clip',
            text: 'col-start-1 row-start-1 transition-[translate] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            copy: 'col-start-1 row-start-1 transition-[translate] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            arrow: 'relative inline-grid size-[1.75em] shrink-0 place-items-center rounded-[inherit] [corner-shape:inherit] transition-[translate,scale,opacity,width,margin] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            icon: 'grid place-items-center transition-[translate,rotate] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            next: 'absolute inset-0 grid place-items-center transition-[translate] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            frame: '',
            spacer: '',
            shaft: '',
        },
        variants: {
            effect: {
                none: {},
                shift: {
                    lead: 'group-hover/action:-ml-[calc(0.875em-0.29rem)] group-focus-visible/action:-ml-[calc(0.875em-0.29rem)] -translate-x-[0.75em] group-hover/action:mr-0 group-hover/action:w-[1.75em] group-hover/action:translate-x-0 group-hover/action:opacity-100 group-focus-visible/action:mr-0 group-focus-visible/action:w-[1.75em] group-focus-visible/action:translate-x-0 group-focus-visible/action:opacity-100',
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:mr-0 group-focus-visible/action:mr-0 group-hover/action:-ml-[0.4em] group-hover/action:w-0 group-hover/action:translate-x-[0.75em] group-hover/action:opacity-0 group-focus-visible/action:-ml-[0.4em] group-focus-visible/action:w-0 group-focus-visible/action:translate-x-[0.75em] group-focus-visible/action:opacity-0',
                },
                swap: {
                    lead: 'scale-30 bg-current/16 group-hover/action:mr-0 group-hover/action:w-[1.75em] group-hover/action:scale-100 group-hover/action:opacity-100 group-focus-visible/action:mr-0 group-focus-visible/action:w-[1.75em] group-focus-visible/action:scale-100 group-focus-visible/action:opacity-100',
                    arrow: 'bg-current/16 group-hover/action:-ml-[0.4em] group-hover/action:w-0 group-hover/action:scale-30 group-hover/action:opacity-0 group-focus-visible/action:-ml-[0.4em] group-focus-visible/action:w-0 group-focus-visible/action:scale-30 group-focus-visible/action:opacity-0',
                },
                detach: {
                    root: "peer/action pr-0 transition-[padding,background-color,color,box-shadow,border-color] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] after:aspect-square after:max-w-[3em] after:self-stretch after:transition-[max-width] after:duration-[calc(500ms*var(--motion-tempo,1))] after:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] after:content-[''] hover:pr-[0.45em] hover:after:max-w-0 before:absolute before:inset-y-0 before:right-0 before:content-[''] hover:before:-right-[3.5em] hover:before:w-[5.5em] focus-visible:pr-[0.45em] focus-visible:after:max-w-0 motion-reduce:transition-none motion-reduce:after:transition-none",
                    arrow: 'absolute inset-y-0 right-0 aspect-square size-auto bg-inherit transition-[translate] duration-[calc(600ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] group-hover/action:translate-x-[calc(100%+0.3em)] group-focus-visible/action:translate-x-[calc(100%+0.3em)]',
                    frame: 'inline-flex max-w-full has-[>.w-full]:w-full',
                    spacer: 'max-w-0 shrink-0 text-sm transition-[max-width,margin] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] peer-hover/action:ml-[0.3em] peer-hover/action:max-w-[3em] peer-focus-visible/action:ml-[0.3em] peer-focus-visible/action:max-w-[3em] motion-reduce:transition-none',
                },
                reveal: {
                    arrow: "pointer-events-none absolute inset-y-0 left-[calc(100%+0.3em)] aspect-square size-auto scale-20 bg-inherit opacity-0 transition-[scale,opacity] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] before:absolute before:inset-0 before:-left-[1.5em] before:content-[''] group-hover/action:pointer-events-auto group-hover/action:scale-100 group-hover/action:opacity-100 group-focus-visible/action:scale-100 group-focus-visible/action:opacity-100",
                    icon: '-rotate-45 group-hover/action:rotate-0 group-focus-visible/action:rotate-0',
                },
                dock: {
                    root: 'overflow-clip',
                    arrow: "before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current/16 before:transition-[scale] before:duration-[calc(600ms*var(--motion-tempo,1))] before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] before:content-[''] group-hover/action:before:scale-[16] group-focus-visible/action:before:scale-[16] motion-reduce:before:transition-none",
                    icon: 'group-hover/action:translate-x-[calc(0.875em-0.29rem)] group-focus-visible/action:translate-x-[calc(0.875em-0.29rem)]',
                },
                forward: {
                    arrow: 'overflow-clip bg-current/16',
                    icon: 'duration-350 group-hover/action:translate-x-[150%] group-focus-visible/action:translate-x-[150%]',
                    next: 'duration-350 -translate-x-[150%] group-hover/action:translate-x-0 group-focus-visible/action:translate-x-0',
                },
                halo: {
                    root: "before:absolute before:-inset-px before:-z-10 before:rounded-[inherit] before:bg-inherit before:opacity-0 before:transition-[inset,opacity] before:duration-[calc(500ms*var(--motion-tempo,1))] before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] before:content-[''] hover:before:-inset-[0.35em] hover:before:opacity-35 focus-visible:before:-inset-[0.35em] focus-visible:before:opacity-35 motion-reduce:before:transition-none",
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                launch: {
                    arrow: 'overflow-clip bg-current/16',
                    icon: '-rotate-45 group-hover/action:translate-x-[130%] group-hover/action:-translate-y-[130%] group-focus-visible/action:translate-x-[130%] group-focus-visible/action:-translate-y-[130%]',
                    next: '-translate-x-[130%] translate-y-[130%] -rotate-45 group-hover/action:translate-0 group-focus-visible/action:translate-0',
                },
                viewfinder: {
                    root: "after:pointer-events-none after:absolute after:-inset-[0.45em] after:scale-115 after:opacity-0 after:transition-[opacity,scale] after:duration-[calc(450ms*var(--motion-tempo,1))] after:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] after:content-[''] after:[background:linear-gradient(var(--foreground)_0_0)_top_left/0.7em_1.5px_no-repeat,linear-gradient(var(--foreground)_0_0)_top_left/1.5px_0.7em_no-repeat,linear-gradient(var(--foreground)_0_0)_top_right/0.7em_1.5px_no-repeat,linear-gradient(var(--foreground)_0_0)_top_right/1.5px_0.7em_no-repeat,linear-gradient(var(--foreground)_0_0)_bottom_left/0.7em_1.5px_no-repeat,linear-gradient(var(--foreground)_0_0)_bottom_left/1.5px_0.7em_no-repeat,linear-gradient(var(--foreground)_0_0)_bottom_right/0.7em_1.5px_no-repeat,linear-gradient(var(--foreground)_0_0)_bottom_right/1.5px_0.7em_no-repeat] hover:after:scale-100 hover:after:opacity-100 focus-visible:after:scale-100 focus-visible:after:opacity-100 motion-reduce:after:transition-none",
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                rollover: {
                    text: 'group-hover/action:-translate-y-[110%] group-focus-visible/action:-translate-y-[110%]',
                    copy: 'translate-y-[110%] group-hover/action:translate-y-0 group-focus-visible/action:translate-y-0',
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                underline: {
                    text: "relative after:absolute after:inset-x-0 after:bottom-[0.1em] after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-[scale] after:duration-[calc(450ms*var(--motion-tempo,1))] after:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] after:content-[''] group-hover/action:after:origin-left group-hover/action:after:scale-x-100 group-focus-visible/action:after:origin-left group-focus-visible/action:after:scale-x-100 motion-reduce:after:transition-none",
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                split: {
                    arrow: "-mr-[calc(0.875em-0.29rem)] ml-[0.5em] before:absolute before:top-1/2 before:-left-[0.45em] before:h-[1.1em] before:w-px before:-translate-y-1/2 before:bg-current/35 before:transition-[scale] before:duration-[calc(450ms*var(--motion-tempo,1))] before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] before:content-[''] group-hover/action:before:scale-y-[1.9] group-focus-visible/action:before:scale-y-[1.9] motion-reduce:before:transition-none",
                    icon: 'group-hover/action:translate-x-[0.15em] group-focus-visible/action:translate-x-[0.15em]',
                },
                lift: {
                    icon: 'group-hover/action:translate-x-[0.12em] group-hover/action:-translate-y-[0.12em] group-hover/action:-rotate-45 group-focus-visible/action:translate-x-[0.12em] group-focus-visible/action:-translate-y-[0.12em] group-focus-visible/action:-rotate-45',
                    arrow: '-mr-[calc(0.875em-0.29rem)]',
                },
                swipe: {
                    root: "overflow-clip pl-[2.55em]! pr-[1em]! transition-[padding,background-color,color,box-shadow,border-color] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] before:absolute before:top-1/2 before:left-[0.4em] before:-z-10 before:h-[1.75em] before:w-[1.75em] before:-translate-y-1/2 before:rounded-[inherit] before:bg-current/16 before:transition-[width] before:duration-[calc(500ms*var(--motion-tempo,1))] before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] before:content-[''] hover:pr-[2.55em]! hover:pl-[1em]! hover:before:w-[calc(100%-0.8em)] focus-visible:pr-[2.55em]! focus-visible:pl-[1em]! focus-visible:before:w-[calc(100%-0.8em)] motion-reduce:transition-none motion-reduce:before:transition-none",
                    arrow: 'absolute top-1/2 left-[0.4em] -translate-y-1/2 transition-[left] duration-500 group-hover/action:left-[calc(100%-2.15em)] group-focus-visible/action:left-[calc(100%-2.15em)]',
                },
                rise: {
                    root: "overflow-clip before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-current/16 before:transition-[scale] before:duration-[calc(500ms*var(--motion-tempo,1))] before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] before:content-[''] hover:before:scale-y-100 focus-visible:before:scale-y-100 motion-reduce:before:transition-none",
                    icon: 'group-hover/action:-rotate-90 group-focus-visible/action:-rotate-90',
                    arrow: '-mr-[calc(0.875em-0.29rem)]',
                },
                glint: {
                    root: "overflow-clip after:pointer-events-none after:absolute after:inset-y-0 after:-left-1/2 after:w-1/2 after:-translate-x-full after:skew-x-[-20deg] after:bg-linear-to-r after:from-transparent after:via-white/60 after:to-transparent after:content-[''] hover:after:translate-x-[400%] hover:after:transition-[translate] hover:after:duration-700 hover:after:ease-in-out focus-visible:after:translate-x-[400%] focus-visible:after:transition-[translate] focus-visible:after:duration-700 motion-reduce:after:hidden",
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                press: {
                    root: "shadow-[0_0.25em_0_rgb(0_0_0/0.28)] transition-[translate,box-shadow,background-color,color,border-color] duration-200 ease-out before:absolute before:inset-0 before:-z-10 before:content-[''] hover:-translate-y-[0.1em] hover:before:-inset-y-[0.35em] hover:shadow-[0_0.35em_0_rgb(0_0_0/0.28)] focus-visible:-translate-y-[0.1em] focus-visible:shadow-[0_0.35em_0_rgb(0_0_0/0.28)] active:translate-y-[0.15em] active:shadow-[0_0.1em_0_rgb(0_0_0/0.28)] active:duration-75 motion-reduce:transition-none",
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                flood: {
                    root: "overflow-clip transition-[color,background-color,box-shadow,border-color] duration-750 ease-[cubic-bezier(0.77,0,0.175,1)] before:absolute before:inset-0 before:-z-10 before:bg-(--action-fill,var(--foreground)) before:transition-[clip-path] before:duration-750 before:ease-[cubic-bezier(0.77,0,0.175,1)] before:content-[''] before:[clip-path:circle(0_at_calc(100%_-_2em)_50%)] hover:text-(--action-fill-text,var(--background)) hover:before:[clip-path:circle(150%_at_calc(100%_-_2em)_50%)] focus-visible:text-(--action-fill-text,var(--background)) focus-visible:before:[clip-path:circle(150%_at_calc(100%_-_2em)_50%)] motion-reduce:transition-none motion-reduce:before:transition-none",
                    arrow: '-mr-[calc(0.875em-0.29rem)] group-hover/action:translate-x-[0.2em] group-focus-visible/action:translate-x-[0.2em]',
                },
                stretch: {
                    icon: 'group-hover/action:translate-x-[0.25em] group-focus-visible/action:translate-x-[0.25em]',
                    shaft: 'origin-right transform-fill transition-[scale] duration-[calc(450ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] group-hover/action:scale-x-[1.5] group-focus-visible/action:scale-x-[1.5] motion-reduce:transition-none',
                    arrow: '-mr-[calc(0.875em-0.29rem)]',
                },
            },
            size: {
                default: { spacer: 'w-9' },
                xs: { spacer: 'w-6' },
                sm: { spacer: 'w-8' },
                lg: { spacer: 'w-10' },
            },
        },
        defaultVariants: {
            effect: 'shift',
            size: 'default',
        },
    });
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, type ButtonProps } from '@/components/ui/button';
    import type { ActionButtonProps } from './index.js';

    let {
        ref = $bindable(null),
        effect = 'shift',
        size = 'default',
        icon,
        class: className,
        children,
        ...restProps
    }: ActionButtonProps = $props();

    const styles = $derived(
        actionButton({
            effect,
            size:
                size === 'xs' || size === 'sm' || size === 'lg'
                    ? size
                    : 'default',
        }),
    );
</script>

{#snippet arrow()}
    {#if icon}
        {@render icon()}
    {:else}
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="overflow-visible"
        >
            <path d="M5 12h14" class={styles.shaft()} />
            <path d="M13 6l6 6-6 6" />
        </svg>
    {/if}
{/snippet}

{#snippet button()}
    <Button
        bind:ref
        data-tlxk="action-button"
        data-effect={effect}
        {size}
        {...restProps as ButtonProps}
        class={cn(styles.root(), className)}
    >
        {#if effect === 'swap' || effect === 'shift'}
            <span aria-hidden="true" class={styles.lead()}>
                {@render arrow()}
            </span>
        {/if}
        <span class={styles.label()}>
            <span class={styles.text()}>{@render children?.()}</span>
            {#if effect === 'rollover'}
                <span aria-hidden="true" class={styles.copy()}>
                    {@render children?.()}
                </span>
            {/if}
        </span>
        <span aria-hidden="true" class={styles.arrow()}>
            <span class={styles.icon()}>{@render arrow()}</span>
            {#if effect === 'forward' || effect === 'launch'}
                <span class={styles.next()}>{@render arrow()}</span>
            {/if}
        </span>
    </Button>
{/snippet}

{#if effect === 'none'}
    <Button
        bind:ref
        data-tlxk="action-button"
        data-effect={effect}
        {size}
        {...restProps as ButtonProps}
        class={className}
    >
        {@render children?.()}
    </Button>
{:else if effect === 'detach'}
    <span class={styles.frame()}>
        {@render button()}
        <span aria-hidden="true" class={styles.spacer()}></span>
    </span>
{:else}
    {@render button()}
{/if}
