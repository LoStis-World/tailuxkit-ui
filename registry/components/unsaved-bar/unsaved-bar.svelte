<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type UnsavedBarProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        dirty: boolean;
        saving?: boolean;
        message?: string;
        saveLabel?: string;
        discardLabel?: string;
        form?: string;
        onsave?: () => void;
        ondiscard?: () => void;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';

    let {
        ref = $bindable(null),
        dirty,
        saving = false,
        message = 'You have unsaved changes',
        saveLabel = 'Save',
        discardLabel = 'Discard',
        form,
        onsave,
        ondiscard,
        actions,
        class: className,
        ...restProps
    }: UnsavedBarProps = $props();

    let bar = $state<HTMLElement | null>(null);

    export function nudge() {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            bar?.animate({ opacity: [1, 0.5, 1] }, 300);
        } else {
            bar?.animate(
                { translate: ['0', '-8px', '7px', '-5px', '3px', '0'] },
                { duration: 400, easing: 'ease-out' },
            );
        }

        bar?.querySelector<HTMLElement>('button')?.focus();
    }

    function guard() {
        if (!dirty) {
            return;
        }

        return on(window, 'beforeunload', (event) => event.preventDefault());
    }
</script>

<div
    bind:this={ref}
    {@attach guard}
    role="region"
    aria-label={message}
    data-tlxk="unsaved-bar"
    data-dirty={dirty ? '' : undefined}
    inert={!dirty}
    {...restProps}
    class={cn(
        'pointer-events-none fixed inset-x-4 bottom-4 z-40 flex translate-y-[calc(100%+1.5rem)] justify-center opacity-0 data-dirty:translate-y-0 data-dirty:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]',
        className,
    )}
>
    <div
        bind:this={bar}
        data-tlxk="unsaved-bar-panel"
        class="pointer-events-auto flex w-full max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border bg-popover p-2 ps-4 text-popover-foreground shadow-2xl"
    >
        <p class="me-auto py-1 text-sm font-medium">{message}</p>
        {#if actions}
            {@render actions()}
        {:else}
            <div class="flex gap-2">
                {#if ondiscard}
                    <Button
                        variant="ghost"
                        size="sm"
                        disabled={saving}
                        onclick={ondiscard}
                    >
                        {discardLabel}
                    </Button>
                {/if}
                <Button
                    size="sm"
                    type={form ? 'submit' : 'button'}
                    {form}
                    disabled={saving}
                    onclick={onsave}
                >
                    {saveLabel}
                </Button>
            </div>
        {/if}
    </div>
</div>
<p class="sr-only" aria-live="polite">{dirty ? message : ''}</p>
