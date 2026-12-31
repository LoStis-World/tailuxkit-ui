<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementMarqueeProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        messages?: string[];
        label?: string;
        pauseLabel?: string;
        duration?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Marquee } from '@/components/marquee';

    let {
        ref = $bindable(null),
        messages = [
            'Shared albums now work offline',
            'Search finds text on signs and menus',
            'Storage plans start at 50 GB',
            'Your photos stay in Europe',
        ],
        label = 'Announcements',
        pauseLabel = 'Pause the announcements',
        duration = '40s',
        class: className,
        ...restProps
    }: AnnouncementMarqueeProps = $props();
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-marquee"
    aria-label={label}
    {...restProps}
    class={cn(
        'group/announce flex items-center gap-3 bg-foreground py-2.5 pr-3 text-background',
        className,
    )}
>
    <Marquee
        {duration}
        gap="2.5rem"
        class="mask-[linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto group-has-[[data-announce-pause]:checked]/announce:*:paused"
    >
        {#each messages as message, i (i)}
            <span
                class="flex flex-auto shrink-0 items-center gap-10 whitespace-nowrap"
            >
                {message}
                <span
                    aria-hidden="true"
                    class="flex-1 text-center text-background/50"
                >
                    ✦
                </span>
            </span>
        {/each}
    </Marquee>
    <label
        class="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-background/30 text-background/80 transition-colors hover:text-background has-focus-visible:ring-[3px] has-focus-visible:ring-background/60 motion-reduce:hidden"
    >
        <input type="checkbox" class="sr-only" data-announce-pause />
        <span class="sr-only">{pauseLabel}</span>
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="size-3 fill-current group-has-[[data-announce-pause]:checked]/announce:hidden"
        >
            <rect x="3.5" y="3" width="3" height="10" rx="0.75" />
            <rect x="9.5" y="3" width="3" height="10" rx="0.75" />
        </svg>
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="hidden size-3 fill-current group-has-[[data-announce-pause]:checked]/announce:block"
        >
            <path
                d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"
            />
        </svg>
    </label>
</aside>
