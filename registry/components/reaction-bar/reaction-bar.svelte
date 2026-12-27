<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';

    export type Reaction = {
        id: string;
        label: string;
        char?: string;
        src?: string;
    };

    export type ReactionBarProps = Omit<
        HTMLAttributes<HTMLDivElement>,
        'children'
    > & {
        ref?: HTMLDivElement | null;
        reactions: Reaction[];
        counts?: Record<string, number>;
        mine?: string[];
        single?: boolean;
        label?: string;
        addLabel?: string;
        format?: (count: number) => string;
        disabled?: boolean;
        tooltipDelay?: number;
        onreact?: (id: string, active: boolean) => void;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import * as Popover from '@/components/ui/popover';
    import { cn } from '@/lib/utils.js';
    import { collapseOut } from '@/lib/collapse-out.js';
    import { Tooltip } from '../tooltip/index.js';

    let {
        ref = $bindable(null),
        reactions,
        counts = {},
        mine = $bindable([]),
        single = false,
        label = 'Reactions',
        addLabel = 'Add reaction',
        format = String,
        disabled = false,
        tooltipDelay = 300,
        onreact,
        class: className,
        ...restProps
    }: ReactionBarProps = $props();

    let open = $state(false);
    let previewed = $state<Reaction>();
    let closeTo: string | null | undefined;

    const total = (reaction: Reaction) =>
        (counts[reaction.id] ?? 0) + (mine.includes(reaction.id) ? 1 : 0);

    const shown = $derived(reactions.filter((reaction) => total(reaction) > 0));

    function toggle(reaction: Reaction) {
        const active = !mine.includes(reaction.id);
        const replaced = single && active ? mine : [];

        mine = active
            ? [...(single ? [] : mine), reaction.id]
            : mine.filter((id) => id !== reaction.id);

        for (const id of replaced) {
            onreact?.(id, false);
        }

        onreact?.(reaction.id, active);
    }

    async function press(event: MouseEvent, reaction: Reaction) {
        toggle(reaction);

        if (event.detail > 0) {
            return;
        }

        await tick();

        if (!shown.includes(reaction)) {
            ref?.querySelector<HTMLElement>('[data-reaction-add]')?.focus();
        }
    }

    function pick(event: MouseEvent, reaction: Reaction) {
        toggle(reaction);
        closeTo = event.detail > 0 ? null : reaction.id;
        open = false;
    }

    function focusAfterClose(event: Event) {
        const id = closeTo;
        closeTo = undefined;

        if (id === undefined) {
            return;
        }

        event.preventDefault();

        if (id !== null) {
            void tick().then(() => {
                const chip = ref?.querySelector<HTMLElement>(
                    `[data-reaction="${CSS.escape(id)}"]`,
                );
                (
                    chip ??
                    ref?.querySelector<HTMLElement>('[data-reaction-add]')
                )?.focus();
            });
        }
    }
</script>

{#snippet face(reaction: Reaction)}
    {#if reaction.src}
        <img
            src={reaction.src}
            alt=""
            class="size-[1.25em] transition-[scale] duration-150 ease-out group-active/reaction:scale-85 motion-reduce:transition-none"
        />
    {:else}
        <span
            aria-hidden="true"
            class="text-[1.15em] leading-none transition-[scale] duration-150 ease-out group-active/reaction:scale-85 motion-reduce:transition-none"
        >
            {reaction.char}
        </span>
    {/if}
{/snippet}

<div
    bind:this={ref}
    role="group"
    aria-label={label}
    {...restProps}
    data-tlxk="reaction-bar"
    class={cn('flex flex-wrap items-center gap-1.5', className)}
>
    {#each shown as reaction (reaction.id)}
        <Tooltip text={reaction.label} delay={tooltipDelay} arrow={false}>
            {#snippet trigger({ props })}
                <button
                    {...props}
                    out:collapseOut={{ axis: 'x' }}
                    type="button"
                    data-reaction={reaction.id}
                    aria-pressed={mine.includes(reaction.id)}
                    {disabled}
                    onclick={(event) => press(event, reaction)}
                    class="group/reaction inline-flex h-8 items-center gap-1.5 rounded-full border bg-background px-2.5 text-sm font-medium text-muted-foreground transition-[background-color,border-color,color,opacity,scale] duration-150 ease-out outline-none select-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:border-primary/50 aria-pressed:bg-primary/10 aria-pressed:text-foreground motion-reduce:transition-none starting:scale-90 starting:opacity-0"
                >
                    <span class="sr-only">{reaction.label}</span>
                    {@render face(reaction)}
                    <span class="tabular-nums">{format(total(reaction))}</span>
                </button>
            {/snippet}
        </Tooltip>
    {/each}

    <Popover.Root bind:open>
        <Popover.Trigger {disabled}>
            {#snippet child({ props })}
                <Tooltip text={addLabel} delay={tooltipDelay} arrow={false}>
                    {#snippet trigger({ props: tip })}
                        <button
                            {...tip}
                            {...props}
                            type="button"
                            data-reaction-add
                            aria-label={addLabel}
                            class="inline-flex size-8 items-center justify-center rounded-full border border-dashed text-muted-foreground transition-colors outline-none hover:border-solid hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:border-solid data-[state=open]:bg-muted data-[state=open]:text-foreground"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-4"
                            >
                                <path
                                    d="M20.9 13A9 9 0 1 1 11 3.1M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0M16 5h6M19 2v6"
                                />
                            </svg>
                        </button>
                    {/snippet}
                </Tooltip>
            {/snippet}
        </Popover.Trigger>
        <Popover.Content
            align="start"
            class="w-auto max-w-72 p-1.5"
            onCloseAutoFocus={focusAfterClose}
        >
            <div
                role="group"
                aria-label={addLabel}
                class="flex flex-wrap gap-0.5"
            >
                {#each reactions as reaction (reaction.id)}
                    <button
                        type="button"
                        aria-label={reaction.label}
                        aria-pressed={mine.includes(reaction.id)}
                        onclick={(event) => pick(event, reaction)}
                        onpointerenter={() => (previewed = reaction)}
                        onfocus={() => (previewed = reaction)}
                        class="group/reaction grid size-9 place-items-center rounded-md text-xl outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:bg-primary/10"
                    >
                        {@render face(reaction)}
                    </button>
                {/each}
            </div>
            <p
                aria-hidden="true"
                class="m-0 h-6 truncate px-1.5 pt-1 text-xs text-muted-foreground"
            >
                {previewed?.label}
            </p>
        </Popover.Content>
    </Popover.Root>
</div>
