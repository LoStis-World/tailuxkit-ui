<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ShowcaseSwitcherProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        dwell?: number;
        label?: string;
        railClass?: string;
        panelsClass?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import {
        setShowcaseSwitcherContext,
        type ShowcaseSwitcherEntry,
    } from './context.js';

    let {
        ref = $bindable(null),
        dwell = 5,
        label = 'Component showcase',
        railClass,
        panelsClass,
        class: className,
        children,
        ...restProps
    }: ShowcaseSwitcherProps = $props();

    const uid = $props.id();

    let entries = $state<ShowcaseSwitcherEntry[]>([]);
    let activeId = $state(-1);
    const collected: ShowcaseSwitcherEntry[] = [];
    let nextId = 0;

    function sync(): void {
        entries = collected.map((entry) => ({ ...entry }));
    }

    setShowcaseSwitcherContext({
        entries: () => entries,
        activeId: () => activeId,
        register: () => {
            const id = nextId++;

            collected.push({ id });

            if (activeId === -1) {
                activeId = id;
            }

            sync();

            return id;
        },
        unregister: (id) => {
            const index = collected.findIndex((entry) => entry.id === id);

            if (index !== -1) {
                collected.splice(index, 1);
            }

            if (activeId === id) {
                activeId = collected[0]?.id ?? -1;
            }

            sync();
        },
        setTrigger: (id, trigger, triggerLabel) => {
            const entry = collected.find((item) => item.id === id);

            if (entry) {
                entry.trigger = trigger;
                entry.label = triggerLabel;
                sync();
            }
        },
        setPanel: (id, panel) => {
            const entry = collected.find((item) => item.id === id);

            if (entry) {
                entry.panel = panel;
                sync();
            }
        },
        tabId: (id) => `sw-${uid}-tab-${id}`,
        panelId: (id) => `sw-${uid}-panel-${id}`,
        labelId: (id) => `sw-${uid}-label-${id}`,
    });

    const activeEntry = $derived(
        entries.find((entry) => entry.id === activeId),
    );

    function step(delta: number): void {
        if (entries.length === 0) {
            return;
        }

        const position = entries.findIndex((entry) => entry.id === activeId);
        const count = entries.length;
        const next = (((position + delta) % count) + count) % count;

        activeId = entries[next].id;
    }

    const reducedMotion =
        typeof matchMedia === 'function' &&
        matchMedia('(prefers-reduced-motion: reduce)').matches;

    function advance(node: HTMLElement) {
        if (reducedMotion) {
            return;
        }

        let cleanup: (() => void) | undefined;
        let cancelled = false;

        import('./showcase-switcher.svelte.js').then(({ autoAdvance }) => {
            if (!cancelled) {
                cleanup = autoAdvance(node, { next: () => step(1) });
            }
        });

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }

    function onkeydown(event: KeyboardEvent): void {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            step(1);
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            step(-1);
        } else if (event.key === 'Home') {
            activeId = entries[0]?.id ?? activeId;
        } else if (event.key === 'End') {
            activeId = entries[entries.length - 1]?.id ?? activeId;
        } else {
            return;
        }

        event.preventDefault();
        ref?.querySelector<HTMLElement>(`#sw-${uid}-tab-${activeId}`)?.focus();
    }
</script>

<div
    bind:this={ref}
    {@attach advance}
    data-tlxk="showcase-switcher"
    style:--sw-dwell="{dwell}s"
    {...restProps}
    class={cn(
        'grid gap-4 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-6',
        className,
    )}
>
    {@render children()}

    <!-- svelte-ignore a11y_interactive_supports_focus -->
    <div
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        {onkeydown}
        class={cn(
            'flex gap-2 overflow-x-auto scrollbar-none lg:flex-col lg:gap-1.5 lg:overflow-visible',
            railClass,
        )}
    >
        {#each entries as entry (entry.id)}
            {const selected = $derived(entry.id === activeId)}
            <div
                data-tlxk="showcase-switcher-trigger"
                data-active={selected ? '' : undefined}
                class="group/sw relative flex min-w-44 shrink-0 flex-col items-start gap-1 overflow-hidden rounded-xl border bg-card px-4 py-3 text-left transition-colors data-active:border-primary/40 data-active:bg-accent has-[>button:focus-visible]:ring-2 has-[>button:focus-visible]:ring-ring after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-primary after:scale-x-0 motion-reduce:data-active:after:scale-x-100 lg:min-w-0 lg:flex-1"
            >
                <div id="sw-{uid}-label-{entry.id}" class="min-w-0">
                    {@render entry.trigger?.()}
                </div>

                <button
                    type="button"
                    role="tab"
                    id="sw-{uid}-tab-{entry.id}"
                    aria-selected={selected}
                    aria-controls="sw-{uid}-panel-{entry.id}"
                    aria-label={entry.label}
                    aria-labelledby={entry.label
                        ? undefined
                        : `sw-${uid}-label-${entry.id}`}
                    tabindex={selected ? 0 : -1}
                    onclick={() => (activeId = entry.id)}
                    class="absolute inset-0 rounded-[inherit] outline-none"
                ></button>
            </div>
        {/each}
    </div>

    <div
        class={cn(
            'relative isolate min-h-[clamp(18rem,44vh,26rem)] overflow-hidden rounded-2xl',
            panelsClass,
        )}
    >
        {#each entries as entry (entry.id)}
            {const selected = $derived(entry.id === activeId)}
            <div
                role="tabpanel"
                id="sw-{uid}-panel-{entry.id}"
                aria-labelledby="sw-{uid}-tab-{entry.id}"
                aria-hidden={!selected}
                inert={!selected}
                data-tlxk="showcase-switcher-panel"
                data-active={selected ? '' : undefined}
                class="absolute inset-0 opacity-0 transition-opacity duration-500 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:duration-[0.01ms] data-active:opacity-100"
            >
                {@render entry.panel?.()}
            </div>
        {/each}
    </div>

    <div class="sr-only" aria-live="polite">
        {#if activeEntry?.label}
            {activeEntry.label}
        {:else if activeEntry?.trigger}
            {@render activeEntry.trigger()}
        {/if}
    </div>
</div>
