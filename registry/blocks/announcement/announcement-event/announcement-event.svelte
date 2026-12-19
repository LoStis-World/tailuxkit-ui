<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementEventProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        date?: string;
        month?: string;
        day?: string;
        title?: string;
        details?: string;
        link?: { label: string; href: string } | null;
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        date = '2027-03-12',
        month = 'Mar',
        day = '12',
        title = 'Live: sorting ten thousand photos in one evening',
        details = 'Online · 18:00 CET · 45 minutes',
        link = { label: 'Save a seat', href: '#' },
        label = 'Upcoming event',
        class: className,
        ...restProps
    }: AnnouncementEventProps = $props();
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-event"
    aria-label={label}
    {...restProps}
    class={cn('px-4 py-3 sm:px-6', className)}
>
    <div
        class="relative mx-auto flex max-w-3xl items-center gap-4 rounded-[calc(var(--radius)*2)] border bg-card p-2 pe-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
    >
        <time
            datetime={date}
            class="flex w-14 shrink-0 flex-col items-center rounded-[calc(var(--radius)*1.25)] bg-primary py-1.5 text-primary-foreground"
        >
            <span class="text-[0.625rem] font-semibold tracking-wide uppercase">
                {month}
            </span>
            <span class="text-xl leading-none font-semibold tabular-nums">
                {day}
            </span>
        </time>
        <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-pretty">{title}</p>
            {#if details}
                <p class="mt-0.5 text-xs text-muted-foreground">{details}</p>
            {/if}
        </div>
        {#if link}
            <a
                href={link.href}
                class="grid shrink-0 place-items-center rounded-full bg-foreground text-xs font-semibold text-background outline-none after:absolute after:inset-0 hover:bg-foreground/85 max-sm:size-8 sm:px-3.5 sm:py-1.5"
            >
                <span class="max-sm:sr-only">{link.label}</span>
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="size-4 sm:hidden"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        {/if}
    </div>
</aside>
