<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementProgressProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        badge?: string;
        message?: string;
        value?: number;
        max?: number;
        unit?: string;
        link?: { label: string; href: string } | null;
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        badge = 'Beta',
        message = 'Shared family libraries open to the first thousand households.',
        value = 812,
        max = 1000,
        unit = 'places taken',
        link = { label: 'Join the beta', href: '#' },
        label = 'Beta announcement',
        class: className,
        ...restProps
    }: AnnouncementProgressProps = $props();

    const share = $derived(Math.min(1, Math.max(0, value / max)));
    const format = new Intl.NumberFormat('en');
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-progress"
    aria-label={label}
    {...restProps}
    class={cn('bg-foreground px-4 py-3 text-background sm:px-6', className)}
>
    <div
        class="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:gap-6"
    >
        <p class="flex flex-1 items-start gap-3 text-pretty">
            {#if badge}
                <span
                    class="shrink-0 rounded-full bg-background/15 px-2.5 py-0.5 text-sm font-medium"
                >
                    {badge}
                </span>
            {/if}
            {message}
        </p>
        <div class="flex items-center gap-3 md:w-80">
            <div
                aria-hidden="true"
                style:--share={share}
                class="h-1.5 flex-1 overflow-clip rounded-full bg-background/20 before:block before:h-full before:w-[calc(var(--share)*100%)] before:rounded-full before:bg-background before:transition-[width] before:delay-300 before:duration-1500 before:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:before:w-0"
            ></div>
            <span class="shrink-0 text-sm tabular-nums opacity-80">
                {format.format(value)} of {format.format(max)}
                <span class="sr-only">{unit}</span>
            </span>
        </div>
        {#if link}
            <a
                href={link.href}
                class="shrink-0 self-start rounded-full bg-background px-5 py-2 font-medium text-foreground outline-none hover:bg-background/90 focus-visible:ring-[3px] focus-visible:ring-background/60 md:self-auto"
            >
                {link.label}
            </a>
        {/if}
    </div>
</aside>
