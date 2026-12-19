<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { ButtonProps } from '@/components/ui/button';

    export type HoldButtonFrom =
        'point' | 'start' | 'end' | 'center' | 'top' | 'bottom';

    export type HoldButtonProps = ButtonProps & {
        duration?: number;
        from?: HoldButtonFrom;
        hint?: string;
        onconfirm?: () => void;
        confirmed?: Snippet;
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        duration = 1200,
        from = 'point',
        hint = 'Press and hold to confirm',
        variant = 'destructive',
        onconfirm,
        confirmed,
        class: className,
        children,
        ...restProps
    }: HoldButtonProps = $props();

    const hintId = $props.id();

    let holding = $state(false);
    let done = $state(false);
    let origin = $state(50);
    let timer: ReturnType<typeof setTimeout> | undefined;

    function start(at = 50) {
        if (holding || restProps.disabled) {
            return;
        }

        origin = at;
        done = false;
        holding = true;
        timer = setTimeout(() => {
            holding = false;
            done = true;
            onconfirm?.();
        }, duration);
    }

    function stop() {
        clearTimeout(timer);
        holding = false;
    }

    function press(event: PointerEvent & { currentTarget: HTMLElement }) {
        if (event.button !== 0) {
            return;
        }

        const button = event.currentTarget;
        const box = button.getBoundingClientRect();
        const at = ((event.clientX - box.left) / box.width) * 100;

        button.setPointerCapture(event.pointerId);

        if (!holding) {
            button.style.setProperty('--hold-x', `${at}%`);
            button.dataset.aim = '';
            // Reading the style moves the empty fill to the press point before the hold transition starts.
            getComputedStyle(button, '::before').getPropertyValue('clip-path');
            delete button.dataset.aim;
        }

        start(at);
    }

    function key(event: KeyboardEvent) {
        if (event.key !== ' ' && event.key !== 'Enter') {
            return;
        }

        event.preventDefault();

        if (event.type === 'keyup') {
            stop();
        } else if (!event.repeat) {
            start();
        }
    }
</script>

<Button
    bind:ref
    {variant}
    data-tlxk="hold-button"
    data-from={from}
    data-holding={holding ? '' : undefined}
    data-done={done ? '' : undefined}
    aria-describedby={hintId}
    style="--hold: {duration}ms; --hold-x: {origin}%"
    {...restProps}
    onpointerdown={press}
    onpointerup={stop}
    onpointercancel={stop}
    onlostpointercapture={stop}
    onkeydown={key}
    onkeyup={key}
    onblur={stop}
    oncontextmenu={(event: MouseEvent) => event.preventDefault()}
    class={cn(
        "relative isolate touch-manipulation overflow-clip [-webkit-touch-callout:none] before:absolute before:inset-0 before:-z-10 before:bg-current/20 before:transition-[clip-path] before:duration-200 before:ease-out before:content-[''] before:[clip-path:var(--hold-clip)] [--hold-clip:inset(0_calc(100%_-_var(--hold-x))_0_var(--hold-x))] data-[from=bottom]:[--hold-clip:inset(100%_0_0_0)] data-[from=center]:[--hold-clip:inset(50%)] data-[from=end]:[--hold-clip:inset(0_0_0_100%)] data-[from=start]:[--hold-clip:inset(0_100%_0_0)] data-[from=top]:[--hold-clip:inset(0_0_100%_0)] rtl:data-[from=end]:[--hold-clip:inset(0_100%_0_0)] rtl:data-[from=start]:[--hold-clip:inset(0_0_0_100%)] data-aim:before:transition-none data-done:before:[clip-path:inset(0)] data-holding:before:duration-(--hold) data-holding:before:ease-linear data-holding:before:[clip-path:inset(0)]",
        className,
    )}
    {@attach () => () => clearTimeout(timer)}
>
    {#if done && confirmed}
        {@render confirmed()}
    {:else}
        {@render children?.()}
    {/if}
</Button>
<span id={hintId} hidden>{hint}</span>
