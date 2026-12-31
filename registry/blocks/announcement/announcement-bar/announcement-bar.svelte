<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementLink = { label: string; href: string };

    export type AnnouncementBarProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        badge?: string;
        message?: string;
        link?: AnnouncementLink | null;
        variant?: 'solid' | 'subtle';
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        badge = 'New',
        message = 'Shared albums now work offline on every phone.',
        link = { label: 'Read the update', href: '#' },
        variant = 'solid',
        label = 'Announcement',
        class: className,
        ...restProps
    }: AnnouncementBarProps = $props();
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-bar"
    aria-label={label}
    {...restProps}
    class={cn(
        'px-4 py-3 sm:px-6',
        variant === 'solid'
            ? 'bg-primary text-primary-foreground'
            : 'border-b bg-muted text-foreground',
        className,
    )}
>
    <p
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-pretty"
    >
        {#if badge}
            <span
                class={cn(
                    'rounded-full px-2.5 py-0.5 text-sm font-medium',
                    variant === 'solid'
                        ? 'bg-primary-foreground/15'
                        : 'bg-primary text-primary-foreground',
                )}
            >
                {badge}
            </span>
        {/if}
        <span>{message}</span>
        {#if link}
            <a
                href={link.href}
                class={cn(
                    'group/link inline-flex items-center gap-1.5 rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-[3px]',
                    variant === 'solid'
                        ? 'focus-visible:ring-primary-foreground/60'
                        : 'text-[var(--primary-text,var(--primary))] focus-visible:ring-ring/50',
                )}
            >
                {link.label}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/link:translate-x-1"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        {/if}
    </p>
</aside>
