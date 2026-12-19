<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementPillProps = WithElementRef<
        HTMLAttributes<HTMLAnchorElement>
    > & {
        badge?: string;
        message?: string;
        href?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        badge = 'New',
        message = 'YourProject for teams is here',
        href = '#',
        class: className,
        ...restProps
    }: AnnouncementPillProps = $props();
</script>

<a
    bind:this={ref}
    {href}
    data-tlxk="announcement-pill"
    {...restProps}
    class={cn(
        'group mx-auto flex w-fit max-w-full items-center gap-3 rounded-full border bg-background/70 py-1 pr-3 pl-1 text-sm font-medium shadow-xs outline-none backdrop-blur-sm transition-colors hover:border-[color-mix(in_oklab,var(--primary)_45%,var(--border))] hover:bg-background focus-visible:ring-[3px] focus-visible:ring-ring/50',
        className,
    )}
>
    {#if badge}
        <span
            class="shrink-0 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground"
        >
            {badge}
        </span>
    {/if}
    <span class="truncate">{message}</span>
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
    >
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
</a>
