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
        message = 'Albumly for teams is here',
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
        'group mx-auto flex w-fit max-w-full items-center gap-3 rounded-full border bg-background/70 py-1.5 pr-4 pl-1.5 font-medium shadow-xs outline-none backdrop-blur-sm transition-colors hover:border-[color-mix(in_oklab,var(--primary)_45%,var(--border))] hover:bg-background focus-visible:ring-[3px] focus-visible:ring-ring/50',
        className,
    )}
>
    {#if badge}
        <span
            class="shrink-0 rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground"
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
        class="size-4 shrink-0 text-muted-foreground transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-1"
    >
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
</a>
