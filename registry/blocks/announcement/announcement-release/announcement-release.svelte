<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementReleaseProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        version?: string;
        title?: string;
        highlights?: string[];
        link?: { label: string; href: string } | null;
        label?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        version = 'v4.2',
        title = 'What’s new',
        highlights = [
            'Faces grouped across albums',
            'Offline albums on tablets',
            'Faster uploads on slow Wi-Fi',
        ],
        link = { label: 'All changes', href: '#' },
        label = 'Release notes',
        class: className,
        ...restProps
    }: AnnouncementReleaseProps = $props();
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-release"
    aria-label={label}
    {...restProps}
    class={cn('border-b px-4 py-3 text-sm sm:px-6', className)}
>
    <div
        class="mx-auto flex max-w-6xl flex-col gap-x-6 gap-y-2 md:flex-row md:items-center"
    >
        <p class="flex shrink-0 items-center gap-2 font-medium">
            <span
                class="rounded-md bg-foreground px-1.5 py-0.5 tabular-nums text-xs text-background"
            >
                {version}
            </span>
            {title}
        </p>
        <ul
            role="list"
            class="flex flex-1 flex-wrap gap-x-5 gap-y-1 text-muted-foreground"
        >
            {#each highlights as highlight (highlight)}
                <li class="flex items-center gap-2">
                    <span
                        aria-hidden="true"
                        class="size-1.5 shrink-0 rounded-full bg-primary"
                    ></span>
                    {highlight}
                </li>
            {/each}
        </ul>
        {#if link}
            <a
                href={link.href}
                class="shrink-0 self-start rounded-sm font-semibold underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:self-auto"
            >
                {link.label}
            </a>
        {/if}
    </div>
</aside>
