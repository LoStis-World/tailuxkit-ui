<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';

    export type Vote = -1 | 0 | 1;

    export type VoteButtonsProps = Omit<
        HTMLAttributes<HTMLDivElement>,
        'children'
    > & {
        ref?: HTMLDivElement | null;
        value?: Vote;
        variant?: 'arrows' | 'thumbs';
        orientation?: 'horizontal' | 'vertical';
        score?: number;
        up?: number;
        down?: number;
        label?: string;
        upLabel?: string;
        downLabel?: string;
        format?: (count: number) => string;
        disabled?: boolean;
        sparkle?: boolean;
        roll?: boolean;
        onvote?: (value: Vote) => void;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { NumberTicker } from '@/components/number-ticker';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        value = $bindable(0),
        variant = 'arrows',
        orientation = 'horizontal',
        score,
        up,
        down,
        label = 'Vote',
        upLabel = variant === 'thumbs' ? 'Like' : 'Upvote',
        downLabel = variant === 'thumbs' ? 'Dislike' : 'Downvote',
        format = String,
        disabled = false,
        sparkle = false,
        roll = false,
        onvote,
        class: className,
        ...restProps
    }: VoteButtonsProps = $props();

    function vote(direction: 1 | -1) {
        value = value === direction ? 0 : direction;
        onvote?.(value);
    }

    const buttonClass =
        'inline-flex h-full items-center justify-center gap-1.5 rounded-full px-2.5 text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none aria-pressed:text-(--vote) aria-pressed:hover:text-(--vote)';
    const iconClass = $derived(
        sparkle
            ? 'size-[1.15em] overflow-visible transition-[scale] duration-600 ease-[linear(0,0.6_14%,1.22_30%,1.08_40%,0.93_54%,1.03_70%,0.99_84%,1)] group-active/vote:scale-70 group-active/vote:duration-100 group-active/vote:ease-out motion-reduce:transition-none'
            : 'size-[1.15em] transition-[scale] duration-150 ease-out group-active/vote:scale-85 motion-reduce:transition-none',
    );
</script>

{#snippet dots()}
    {#if sparkle}
        <circle
            cx="12"
            cy="12"
            r="18"
            pathLength="7"
            stroke-dasharray="0 1"
            stroke-linecap="round"
            fill="none"
            class="origin-center scale-40 stroke-(--vote) opacity-0 [stroke-width:5] group-aria-pressed/vote:scale-100 group-aria-pressed/vote:[transition:scale_600ms_cubic-bezier(0.16,1,0.3,1)_75ms,stroke-width_600ms_cubic-bezier(0.55,0,0.85,0.6)_75ms] group-aria-pressed/vote:opacity-100 group-aria-pressed/vote:[stroke-width:0] motion-reduce:hidden"
        />
        <circle
            cx="12"
            cy="12"
            r="14"
            pathLength="7"
            stroke-dasharray="0 1"
            stroke-dashoffset="0.5"
            stroke-linecap="round"
            fill="none"
            class="origin-center scale-40 stroke-(--vote-spark,oklch(0.78_0.16_70)) opacity-0 [stroke-width:3.5] group-aria-pressed/vote:scale-100 group-aria-pressed/vote:[transition:scale_500ms_cubic-bezier(0.16,1,0.3,1)_100ms,stroke-width_500ms_cubic-bezier(0.55,0,0.85,0.6)_100ms] group-aria-pressed/vote:opacity-100 group-aria-pressed/vote:[stroke-width:0] motion-reduce:hidden"
        />
    {/if}
{/snippet}

{#snippet arrow(direction: 1 | -1)}
    <svg
        viewBox="0 0 24 24"
        fill={value === direction ? 'currentColor' : 'none'}
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        aria-hidden="true"
        class={cn(iconClass, direction === -1 && 'rotate-180')}
    >
        {@render dots()}
        <path d="M12 3.5 4 12.5h4.5V20h7v-7.5H20Z" />
    </svg>
{/snippet}

{#snippet thumb(direction: 1 | -1)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class={cn(iconClass, direction === -1 && 'rotate-180')}
    >
        {@render dots()}
        <path d="M3 10.5h3.5V20H3Z" />
        <path
            d="M6.5 10.5 10.4 3.6a1.9 1.9 0 0 1 3.5 1.3L13 9.5h5.6a2 2 0 0 1 2 2.4l-1.4 6.5a2 2 0 0 1-2 1.6H6.5"
            fill={value === direction ? 'currentColor' : 'none'}
        />
    </svg>
{/snippet}

{#snippet figure(count: number)}
    {#if roll}
        <NumberTicker value={count} variant="roll" duration={450} />
    {:else}
        {format(count)}
    {/if}
{/snippet}

{#snippet button(direction: 1 | -1, count?: number)}
    <button
        type="button"
        aria-label={direction === 1 ? upLabel : downLabel}
        aria-pressed={value === direction}
        aria-describedby={count !== undefined
            ? `${uid}-${direction === 1 ? 'up' : 'down'}`
            : score !== undefined
              ? `${uid}-score`
              : undefined}
        {disabled}
        onclick={() => vote(direction)}
        style:--vote={direction === 1
            ? 'var(--vote-up, oklch(0.6 0.16 150))'
            : 'var(--vote-down, oklch(0.6 0.2 25))'}
        class={cn('group/vote', buttonClass)}
    >
        {#if variant === 'thumbs'}
            {@render thumb(direction)}
        {:else}
            {@render arrow(direction)}
        {/if}
        {#if count !== undefined}
            <span
                id="{uid}-{direction === 1 ? 'up' : 'down'}"
                class="tabular-nums"
            >
                {@render figure(count + (value === direction ? 1 : 0))}
            </span>
        {/if}
    </button>
{/snippet}

<div
    bind:this={ref}
    role="group"
    aria-label={label}
    {...restProps}
    data-tlxk="vote-buttons"
    data-variant={variant}
    data-orientation={orientation}
    data-disabled={disabled || undefined}
    class={cn(
        'inline-flex h-9 items-center rounded-full border bg-background text-sm font-medium text-foreground select-none data-disabled:opacity-50 data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-9 data-[orientation=vertical]:flex-col data-[orientation=vertical]:py-0.5 data-[orientation=vertical]:[&>button]:h-8 data-[orientation=vertical]:[&>button]:w-full data-[orientation=vertical]:[&>button]:px-0',
        className,
    )}
>
    {#if variant === 'thumbs'}
        {@render button(1, up)}
        <span
            aria-hidden="true"
            class="h-5 w-px shrink-0 bg-border in-data-[orientation=vertical]:h-px in-data-[orientation=vertical]:w-5"
        ></span>
        {@render button(-1, down)}
    {:else}
        {@render button(1)}
        {#if score !== undefined}
            <span
                id="{uid}-score"
                class="min-w-6 px-0.5 text-center tabular-nums in-data-[orientation=vertical]:py-0.5"
            >
                {@render figure(score + value)}
            </span>
        {/if}
        {@render button(-1)}
    {/if}
</div>
