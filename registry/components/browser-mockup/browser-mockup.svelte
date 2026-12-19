<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BrowserMockupProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        url?: string;
        address?: string;
        traffic?: boolean;
        tabs?: Snippet;
        actions?: Snippet;
        children: Snippet;
        tabContainerClass?: string;
        addressContainerClass?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        url,
        address,
        traffic = true,
        tabs,
        actions,
        children,
        class: className,
        tabContainerClass,
        addressContainerClass,
        ...restProps
    }: BrowserMockupProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="browser-mockup"
    {...restProps}
    class={cn(
        'flex min-w-64 flex-col overflow-clip rounded-xl border border-black/10 bg-card text-card-foreground shadow-[0_1px_1px_rgb(0_0_0/0.04),0_10px_28px_-10px_rgb(0_0_0/0.22),0_28px_56px_-18px_rgb(0_0_0/0.16)] dark:border-white/10',
        className,
    )}
>
    <div
        class="flex items-center gap-3 border-b border-black/10 bg-muted/60 px-3.5 py-2.5 dark:border-white/10"
    >
        {#if traffic}
            <div class="flex shrink-0 items-center gap-2" aria-hidden="true">
                <span
                    class="size-3 rounded-full bg-[#ff5f56] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)]"
                ></span>
                <span
                    class="size-3 rounded-full bg-[#ffbd2e] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)]"
                ></span>
                <span
                    class="size-3 rounded-full bg-[#27c93f] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)]"
                ></span>
            </div>
        {/if}

        <div
            class="hidden shrink-0 items-center gap-1 text-muted-foreground/70 sm:flex"
            aria-hidden="true"
        >
            <svg viewBox="0 0 24 24" class="size-4" fill="none">
                <path
                    d="m14 7-5 5 5 5"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <svg viewBox="0 0 24 24" class="size-4 opacity-40" fill="none">
                <path
                    d="m10 7 5 5-5 5"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </div>

        {#if url || address}
            <div
                class={cn(
                    'mx-auto flex h-7 max-w-full min-w-0 flex-1 items-center gap-1.5 overflow-hidden rounded-full bg-black/6 px-2.5 text-xs text-muted-foreground select-none dark:bg-white/8 ring ring-border',
                    addressContainerClass,
                )}
            >
                {#if url}
                    <svg
                        viewBox="0 0 24 24"
                        class="size-3 shrink-0 opacity-70"
                        fill="none"
                        aria-hidden="true"
                    >
                        <rect
                            x="5"
                            y="11"
                            width="14"
                            height="10"
                            rx="2"
                            stroke="currentColor"
                            stroke-width="1.75"
                        />
                        <path
                            d="M8 11V8a4 4 0 0 1 8 0v3"
                            stroke="currentColor"
                            stroke-width="1.75"
                            stroke-linecap="round"
                        />
                    </svg>
                {/if}
                <span class="truncate">{url ?? address}</span>
            </div>
        {/if}

        {#if actions}
            <div class="flex shrink-0 items-center gap-1 ml-auto">
                {@render actions()}
            </div>
        {/if}
    </div>

    {#if tabs}
        <div
            class={cn(
                'flex items-center gap-1 overflow-x-auto border-b border-black/10 bg-muted/40 px-2 py-1.5 scrollbar-none dark:border-white/10 text-xs',
                tabContainerClass,
            )}
        >
            {@render tabs()}
        </div>
    {/if}

    {@render children()}
</div>
