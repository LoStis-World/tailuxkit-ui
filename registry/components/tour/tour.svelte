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
        const target = open && document.querySelector<HTMLElement>(step.target);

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

        return () => {
            target.style.setProperty('anchor-name', before);
        };
    }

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
    onclose={() => {
        open = false;
        index = 0;
    }}
    {...restProps}
    class="fixed inset-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-transparent"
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
