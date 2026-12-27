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
                <span
                    aria-hidden="true"
                    class="relative size-4 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:rounded-full before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:origin-center after:-translate-x-1/2 after:rounded-full after:bg-current group-open:after:scale-y-0 motion-safe:after:transition-transform motion-safe:after:duration-(--accordion-duration) motion-safe:after:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:after:transition-none"
                ></span>
            {:else}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-(--accordion-duration) motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none"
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
    {@attach (item) => item.setAttribute('data-ready', '')}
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
