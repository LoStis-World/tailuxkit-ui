<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
    export type TooltipAlign = 'start' | 'center' | 'end';

    export type TooltipTrigger = {
        props: Record<string, unknown>;
    };

    export type TooltipProps = {
        text?: string;
        side?: TooltipSide;
        align?: TooltipAlign;
        delay?: number;
        duration?: number;
        offset?: string;
        arrow?: boolean;
        interactive?: boolean;
        class?: string;
        tip?: Snippet;
        trigger: Snippet<[TooltipTrigger]>;
    };

    export const TOOLTIP_AREA: Record<
        TooltipSide,
        Record<TooltipAlign, string>
    > = {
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
</script>

<script lang="ts">
    import { createAttachmentKey } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';

    let {
        text,
        side = 'top',
        align = 'center',
        delay = 300,
        duration = 150,
        offset = '0.5rem',
        arrow = true,
        interactive = false,
        class: className,
        tip,
        trigger,
    }: TooltipProps = $props();

    const uid = $props.id();
    const id = `tooltip-${uid}`;
    const anchor = `--tlx-tooltip-${uid}`;

    let triggerEl = $state<HTMLElement | null>(null);

    const attach = createAttachmentKey();

    const triggerProps = $derived({
        [attach]: (node: Element) => {
            triggerEl = node as HTMLElement;

            return () => {
                triggerEl = null;
            };
        },
        style: `anchor-name:${anchor};interest-delay-start:${delay}ms`,
        interestfor: id,
        'aria-describedby': interactive ? undefined : id,
        'aria-details': interactive ? id : undefined,
    });

    function fallbacks(tip: HTMLElement) {
        const el = triggerEl;

        if (!el) {
            return;
        }

        const needsInterest = !('interestForElement' in el);
        const needsPosition = !CSS.supports('anchor-name', '--x');

        if (!needsInterest && !needsPosition) {
            return;
        }

        let cancelled = false;
        let stops: (() => void)[] = [];

        import('./tooltip.svelte.js').then(
            ({ interestFallback, positionFallback }) => {
                if (cancelled) {
                    return;
                }

                if (needsInterest) {
                    stops.push(interestFallback(tip, el, delay, interactive));
                }

                if (needsPosition) {
                    stops.push(positionFallback(tip, el, side, offset));
                }
            },
        );

        return () => {
            cancelled = true;

            for (const stop of stops) {
                stop();
            }

            stops = [];
        };
    }
</script>

{@render trigger({ props: triggerProps })}

<span
    {@attach fallbacks}
    {id}
    role={interactive ? undefined : 'tooltip'}
    popover="hint"
    data-tlxk="tooltip-bubble"
    data-side={side}
    data-arrow={arrow ? '' : undefined}
    data-interactive={interactive ? '' : undefined}
    style:position-anchor={anchor}
    style:position-area={TOOLTIP_AREA[side][align]}
    style:--tooltip-offset={offset}
    style:--tooltip-duration="{duration}ms"
    class={cn(
        "pointer-events-none w-max max-w-xs overflow-visible rounded-xl bg-foreground px-2.5 py-1.5 text-center text-xs font-medium text-balance text-background shadow-md outline-none not-open:opacity-0 after:absolute after:size-2.5 after:rotate-45 after:rounded-[2px] after:bg-inherit after:content-[''] not-data-arrow:after:hidden data-[side=bottom]:after:bottom-full data-[side=bottom]:after:left-1/2 data-[side=bottom]:after:-translate-x-1/2 data-[side=bottom]:after:translate-y-1/2 data-[side=left]:after:top-1/2 data-[side=left]:after:left-full data-[side=left]:after:-translate-x-1/2 data-[side=left]:after:-translate-y-1/2 data-[side=right]:after:top-1/2 data-[side=right]:after:right-full data-[side=right]:after:translate-x-1/2 data-[side=right]:after:-translate-y-1/2 data-[side=top]:after:top-full data-[side=top]:after:left-1/2 data-[side=top]:after:-translate-x-1/2 data-[side=top]:after:-translate-y-1/2 supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:m-(--tooltip-offset) supports-[anchor-name:--a]:[position-try-fallbacks:flip-block,flip-inline] not-supports-[anchor-name:--a]:fixed not-supports-[anchor-name:--a]:inset-auto motion-safe:transition-[opacity,overlay,display] motion-safe:transition-discrete motion-safe:duration-(--tooltip-duration) starting:open:opacity-0 data-interactive:pointer-events-auto data-interactive:max-w-sm data-interactive:rounded-(--radius) data-interactive:border data-interactive:bg-popover data-interactive:p-4 data-interactive:text-start data-interactive:text-sm data-interactive:font-normal data-interactive:text-pretty data-interactive:text-popover-foreground data-interactive:after:hidden",
        className,
    )}
>
    {#if tip}{@render tip()}{:else}{text}{/if}
</span>
