<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLDetailsAttributes } from 'svelte/elements';
    import type { AccordionItemState } from './context.js';

    export type AccordionItemProps = Omit<HTMLDetailsAttributes, 'title'> & {
        ref?: HTMLDetailsElement | null;
        title?: string;
        open?: boolean;
        class?: string;
        icon?: Snippet;
        indicator?: Snippet<[AccordionItemState]>;
        heading?: Snippet<[AccordionItemState]>;
        children: Snippet;
    };
</script>

<script lang="ts">
    import type { AccordionIndicator } from './context.js';
    import { cn } from '@/lib/utils.js';
    import { accordion } from './accordion.svelte';
    import { getAccordionContext } from './context.js';

    const ctx = getAccordionContext();
    const position = ctx.claimIndex();

    let {
        ref = $bindable(null),
        open = $bindable(ctx.initiallyOpen(position)),
        title,
        class: className,
        icon,
        indicator,
        heading,
        children,
        ...restProps
    }: AccordionItemProps = $props();

    const styles = $derived(accordion({ variant: ctx.variant }));

    const marker = $derived(
        indicator ??
            (typeof ctx.indicator === 'function' ? ctx.indicator : undefined),
    );
    const kind = $derived(
        marker ? null : (ctx.indicator as AccordionIndicator),
    );

    const leadingIcon = $derived(icon ?? ctx.icon);
</script>

{#snippet mark()}
    {#if marker}
        <span
            data-tlxk="accordion-indicator"
            class="shrink-0 text-muted-foreground"
        >
            {@render marker({ open })}
        </span>
    {:else if kind !== 'none'}
        <span data-tlxk="accordion-indicator" class={styles.indicator()}>
            {#if kind === 'plus'}
                <span class="relative size-4" aria-hidden="true">
                    <span
                        class="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current"
                    ></span>
                    <span
                        class="absolute inset-y-0 left-1/2 w-0.5 origin-center -translate-x-1/2 rounded-full bg-current group-open:scale-y-0 motion-safe:transition-transform motion-safe:duration-(--accordion-duration) motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                    ></span>
                </span>
            {:else}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-(--accordion-duration) motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            {/if}
        </span>
    {/if}
{/snippet}

<details
    bind:this={ref}
    bind:open
    name={ctx.name}
    data-tlxk="accordion-item"
    {...restProps}
    class={cn(styles.item(), className)}
>
    <summary data-tlxk="accordion-trigger" class={styles.trigger()}>
        {#if ctx.indicatorSide === 'start'}
            {@render mark()}
        {/if}

        {#if leadingIcon || ctx.numbered}
            <span data-tlxk="accordion-lead" class={styles.lead()}>
                {#if leadingIcon}
                    {@render leadingIcon()}
                {:else}
                    <span aria-hidden="true">
                        {String(position + 1).padStart(2, '0')}
                    </span>
                {/if}
            </span>
        {/if}

        <span class={styles.label()}>
            {#if heading}
                {@render heading({ open })}
            {:else}
                {title}
            {/if}
        </span>

        {#if ctx.indicatorSide === 'end'}
            {@render mark()}
        {/if}
    </summary>

    <div data-tlxk="accordion-panel" class={styles.panel()}>
        <div class={styles.panelInner()}>
            <div class={styles.content()}>
                {@render children()}
            </div>
        </div>
    </div>
</details>
