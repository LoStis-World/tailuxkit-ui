<script lang="ts" module>
    import type { HTMLDialogAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TourStep = {
        target: string;
        title: string;
        text: string;
    };

    export type TourProps = WithElementRef<
        Omit<HTMLDialogAttributes, 'open' | 'children'>,
        HTMLDialogElement
    > & {
        steps: TourStep[];
        open?: boolean;
        index?: number;
        backLabel?: string;
        nextLabel?: string;
        doneLabel?: string;
        skipLabel?: string;
        count?: (step: number, total: number) => string;
        onfinish?: () => void;
    };
</script>

<script lang="ts">
    import { onDestroy } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        steps,
        open = $bindable(false),
        index = $bindable(0),
        backLabel = 'Back',
        nextLabel = 'Next',
        doneLabel = 'Done',
        skipLabel = 'Skip tour',
        count = (step, total) => `${step} of ${total}`,
        onfinish,
        class: className,
        ...restProps
    }: TourProps = $props();

    const step = $derived(steps[index]);

    let unmark: (() => void) | undefined;

    function show(dialog: HTMLDialogElement) {
        if (!open) {
            dialog.close();

            return;
        }

        if (!dialog.open) {
            dialog.showModal();
        }
    }

    function mark() {
        if (!open) {
            return;
        }

        unmark?.();
        unmark = undefined;

        const target = document.querySelector<HTMLElement>(step.target);

        if (!target) {
            return;
        }

        const name = `--tour-${uid}`;
        const before = target.style.getPropertyValue('anchor-name');

        target.style.setProperty('anchor-name', name);
        target.scrollIntoView({
            block: 'center',
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant'
                : 'smooth',
        });

        unmark = () => target.style.setProperty('anchor-name', before);
    }

    async function finish(dialog: HTMLDialogElement) {
        open = false;

        await Promise.allSettled(
            dialog.getAnimations().map((animation) => animation.finished),
        );

        if (!open) {
            index = 0;
            unmark?.();
            unmark = undefined;
        }
    }

    onDestroy(() => unmark?.());

    function forward() {
        if (index < steps.length - 1) {
            index += 1;

            return;
        }

        open = false;
        onfinish?.();
    }
</script>

<dialog
    bind:this={ref}
    {@attach show}
    {@attach mark}
    data-tlxk="tour"
    aria-labelledby="{uid}-title"
    aria-describedby="{uid}-text"
    style:--anchor="--tour-{uid}"
    onclose={(event) => finish(event.currentTarget)}
    {...restProps}
    class="fixed inset-0 size-full max-h-none max-w-none bg-transparent p-0 not-open:pointer-events-none not-open:opacity-0 backdrop:bg-transparent motion-safe:transition-[opacity,overlay,display] motion-safe:transition-discrete motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:open:duration-[calc(200ms*var(--motion-tempo,1))] starting:open:opacity-0"
>
    {#if step}
        <div
            aria-hidden="true"
            data-tlxk="tour-spot"
            class="pointer-events-none fixed inset-0 bg-black/50 supports-[anchor-name:--a]:rounded-xl supports-[anchor-name:--a]:bg-transparent supports-[anchor-name:--a]:shadow-[0_0_0_200vmax_oklch(0_0_0/0.5)] supports-[anchor-name:--a]:[inset:calc(anchor(top)-8px)_calc(anchor(right)-8px)_calc(anchor(bottom)-8px)_calc(anchor(left)-8px)] supports-[anchor-name:--a]:[position-anchor:var(--anchor)] motion-safe:transition-[top,right,bottom,left] motion-safe:duration-300 motion-safe:ease-out"
        ></div>
        <div
            data-tlxk="tour-card"
            class={cn(
                'fixed inset-x-4 bottom-4 rounded-2xl border bg-popover p-5 text-popover-foreground shadow-2xl sm:inset-x-auto sm:w-80 supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:m-5 supports-[anchor-name:--a]:max-w-[calc(100vw-2.5rem)] supports-[anchor-name:--a]:[position-anchor:var(--anchor)] supports-[anchor-name:--a]:[position-area:bottom] supports-[anchor-name:--a]:[position-try-fallbacks:flip-block,right,left,center]',
                className,
            )}
        >
            <div aria-live="polite" aria-atomic="true">
                <p class="text-xs font-medium text-muted-foreground">
                    {count(index + 1, steps.length)}
                </p>
                <p id="{uid}-title" class="mt-1 font-semibold">{step.title}</p>
                <p
                    id="{uid}-text"
                    class="mt-1 text-sm text-pretty text-muted-foreground"
                >
                    {step.text}
                </p>
            </div>
            <div class="mt-5 flex items-center gap-2">
                {#if index < steps.length - 1}
                    <Button
                        variant="ghost"
                        size="sm"
                        class="me-auto -ms-2"
                        onclick={() => (open = false)}
                    >
                        {skipLabel}
                    </Button>
                {/if}
                {#if index > 0}
                    <Button
                        variant="outline"
                        size="sm"
                        class={index === steps.length - 1 ? 'ms-auto' : ''}
                        onclick={() => (index -= 1)}
                    >
                        {backLabel}
                    </Button>
                {/if}
                <Button size="sm" autofocus onclick={forward}>
                    {index < steps.length - 1 ? nextLabel : doneLabel}
                </Button>
            </div>
        </div>
    {/if}
</dialog>
