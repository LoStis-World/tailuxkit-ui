<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { RatingProps } from './index.js';

    let {
        ref = $bindable(null),
        value = $bindable(),
        max = 5,
        name,
        label,
        class: className,
        ...restProps
    }: RatingProps = $props();

    const star =
        'M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z';
</script>

{#snippet row(filled: boolean)}
    {#each { length: max }, i (i)}
        <svg
            viewBox="0 0 20 20"
            class={[
                'size-[1em] shrink-0 stroke-current stroke-[1.5] [stroke-linejoin:round]',
                filled ? 'fill-current' : 'fill-transparent',
            ]}
        >
            <path d={star} />
        </svg>
    {/each}
{/snippet}

{#if name}
    <fieldset
        bind:this={ref}
        data-tlxk="rating"
        {...restProps}
        class={cn('inline-flex text-primary', className)}
    >
        <legend class="sr-only">{label ?? 'Rating'}</legend>
        {#each { length: max }, i (i)}
            <label
                class="cursor-pointer rounded-sm has-focus-visible:ring-2 has-focus-visible:ring-ring"
            >
                <input
                    type="radio"
                    {name}
                    value={i + 1}
                    bind:group={value}
                    aria-label="{i + 1} of {max} stars"
                    class="sr-only"
                />
                <svg
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    class="size-[1em] fill-transparent stroke-current stroke-[1.5] transition-[fill] [stroke-linejoin:round] motion-reduce:transition-none [fieldset:hover>label:is(:hover,:has(~_*:hover))_&]:fill-current [fieldset:not(:hover)>label:is(:has(:checked),:has(~_*_:checked))_&]:fill-current"
                >
                    <path d={star} />
                </svg>
            </label>
        {/each}
    </fieldset>
{:else}
    <span
        bind:this={ref}
        data-tlxk="rating"
        role="img"
        aria-label={label ?? `${value ?? 0} out of ${max} stars`}
        {...restProps}
        class={cn('inline-grid w-max text-primary', className)}
    >
        <span class="col-start-1 row-start-1 flex">
            {@render row(false)}
        </span>
        <span
            class="col-start-1 row-start-1 flex w-[calc(var(--rating-fill)*100%)] overflow-hidden"
            style:--rating-fill={Math.min(Math.max((value ?? 0) / max, 0), 1)}
        >
            {@render row(true)}
        </span>
    </span>
{/if}
