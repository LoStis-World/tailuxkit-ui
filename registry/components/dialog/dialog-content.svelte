<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLDialogAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';

    export const dialogContent = tv({
        base: 'w-[calc(100vw-2rem)] max-w-lg rounded-2xl border border-border bg-background p-6 text-foreground shadow-2xl',
    });

    export type DialogContentProps = Omit<HTMLDialogAttributes, 'open'> & {
        ref?: HTMLDialogElement | null;
        class?: string;
        dismissable?: boolean;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { scrollLock } from '@/lib/scroll-lock.js';
    import { cn } from '@/lib/utils.js';
    import { getDialogContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        dismissable = true,
        children,
        ...restProps
    }: DialogContentProps = $props();

    const ctx = getDialogContext();

    let downOnBackdrop = false;

    function register(node: HTMLDialogElement) {
        ctx.register(node);

        return () => ctx.register(null);
    }
</script>

<dialog
    bind:this={ref}
    {@attach register}
    {@attach scrollLock}
    id={ctx.dialogId}
    closedby={dismissable ? 'any' : 'closerequest'}
    data-tlxk="dialog-content"
    aria-labelledby={ctx.hasTitle() ? ctx.titleId : undefined}
    aria-describedby={ctx.hasDescription() ? ctx.descriptionId : undefined}
    onclose={() => ctx.setOpen(false)}
    onpointerdown={(event) => {
        downOnBackdrop = event.target === event.currentTarget;
    }}
    onclick={(event) => {
        if (
            dismissable &&
            downOnBackdrop &&
            event.target === event.currentTarget
        ) {
            ctx.setOpen(false);
        }
    }}
    {...restProps}
    class="m-auto max-w-none overscroll-contain bg-transparent p-0 not-open:scale-96 not-open:opacity-0 backdrop:bg-black/45 backdrop:backdrop-blur-sm not-open:backdrop:opacity-0 motion-safe:transition-[opacity,scale,overlay,display] motion-safe:transition-discrete motion-safe:duration-[calc(200ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-[calc(200ms*var(--motion-tempo,1))] starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:opacity-0"
>
    <div class={cn(dialogContent(), className)}>
        {@render children()}
    </div>
</dialog>
