<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export const popoverContent = tv({
        base: 'z-50 w-72 rounded-2xl bg-popover p-4 text-popover-foreground shadow-2xl ring-1 ring-foreground/5 outline-none not-open:hidden not-open:scale-96 not-open:opacity-0 supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:m-(--popover-offset) supports-[anchor-name:--a]:[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline] not-supports-[anchor-name:--a]:fixed not-supports-[anchor-name:--a]:inset-x-0 not-supports-[anchor-name:--a]:inset-y-auto not-supports-[anchor-name:--a]:mx-auto not-supports-[anchor-name:--a]:mt-[20vh] not-supports-[anchor-name:--a]:w-fit motion-safe:transition-[opacity,scale,overlay,display] motion-safe:transition-discrete motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] dark:ring-foreground/10 starting:open:scale-96 starting:open:opacity-0',
    });

    export type PopoverSide = 'top' | 'right' | 'bottom' | 'left';
    export type PopoverAlign = 'start' | 'center' | 'end';

    export type PopoverContentChild = {
        props: Record<string, unknown> & { class: string };
        open: boolean;
    };

    export type PopoverContentProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        side?: PopoverSide;
        align?: PopoverAlign;
        sideOffset?: number;
        manual?: boolean;
        child?: Snippet<[PopoverContentChild]>;
        children?: Snippet;
    };

    const AREA: Record<PopoverSide, Record<PopoverAlign, string>> = {
        top: { start: 'top span-right', center: 'top', end: 'top span-left' },
        bottom: {
            start: 'bottom span-right',
            center: 'bottom',
            end: 'bottom span-left',
        },
        left: {
            start: 'left span-bottom',
            center: 'left',
            end: 'left span-top',
        },
        right: {
            start: 'right span-bottom',
            center: 'right',
            end: 'right span-top',
        },
    };

    const ORIGIN: Record<PopoverSide, Record<PopoverAlign, string>> = {
        top: { start: 'bottom left', center: 'bottom', end: 'bottom right' },
        bottom: { start: 'top left', center: 'top', end: 'top right' },
        left: { start: 'top right', center: 'right', end: 'bottom right' },
        right: { start: 'top left', center: 'left', end: 'bottom left' },
    };
</script>

<script lang="ts">
    import { createAttachmentKey } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { getPopoverContext } from './context.js';

    let {
        ref = $bindable(null),
        side = 'bottom',
        align = 'center',
        sideOffset = 8,
        manual = false,
        class: className,
        style,
        child,
        children,
        ...restProps
    }: PopoverContentProps = $props();

    const ctx = getPopoverContext();

    const bind = {
        [createAttachmentKey()]: (node: Element) => {
            ref = node as HTMLDivElement;
            ctx.register(node as HTMLElement);

            return () => ctx.register(null);
        },
    };

    const contentProps = $derived({
        ...restProps,
        ...bind,
        id: ctx.id,
        popover: (manual ? 'manual' : 'auto') as 'manual' | 'auto',
        'data-tlxk': 'popover-content',
        'data-side': side,
        'data-align': align,
        ontoggle: (event: Event & { newState: string }) =>
            ctx.setOpen(event.newState === 'open'),
        style: [
            `transform-origin:${ORIGIN[side][align]}`,
            style,
            `position-anchor:${ctx.anchor}`,
            `position-area:${AREA[side][align]}`,
            `--popover-offset:${sideOffset}px`,
        ]
            .filter(Boolean)
            .join(';'),
        class: cn(popoverContent(), className),
    });
</script>

{#if child}
    {@render child({ props: contentProps, open: ctx.open() })}
{:else}
    <div {...contentProps}>
        {@render children?.()}
    </div>
{/if}
