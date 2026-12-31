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
    import { Button } from '@/components/ui/button';

    let {
        ref = $bindable(null),
        date = '2027-03-12',
        month = 'Mar',
        day = '12',
        title = 'Live: sorting ten thousand photos in one evening',
        details = 'Online, 6 pm CET, 45 minutes',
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
    class={cn('px-4 py-4 sm:px-6', className)}
>
    <div
        class="group/event relative mx-auto flex max-w-3xl items-stretch rounded-[calc(var(--radius)*1.6)] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring"
    >
        <time
            datetime={date}
            class="flex w-20 shrink-0 origin-bottom-right flex-col items-center justify-center rounded-[calc(var(--radius)*1.6)] bg-primary py-4 text-primary-foreground transition-[rotate,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/event:-translate-x-1.5 group-hover/event:-rotate-6 motion-reduce:transition-none sm:w-24"
        >
            <span class="text-sm font-medium">{month}</span>
            <span
                class="font-heading text-3xl leading-none font-semibold tabular-nums"
            >
                {day}
            </span>
        </time>
        <div
            class="flex min-w-0 flex-1 items-center gap-4 rounded-[calc(var(--radius)*1.6)] bg-muted p-4 sm:px-6"
        >
            <div class="min-w-0 flex-1">
                <p class="font-medium text-pretty">{title}</p>
                {#if details}
                    <p class="mt-1 text-sm text-muted-foreground">{details}</p>
                {/if}
            </div>
            {#if link}
                <Button
                    size="lg"
                    href={link.href}
                    class="bg-foreground text-background hover:bg-foreground/85 after:absolute after:inset-0 max-sm:w-10 max-sm:px-0"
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
                </Button>
            {/if}
        </div>
    </div>
</aside>
