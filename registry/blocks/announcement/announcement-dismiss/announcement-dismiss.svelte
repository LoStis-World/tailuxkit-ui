<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementDismissProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        message?: string;
        link?: { label: string; href: string } | null;
        label?: string;
        closeLabel?: string;
        storageKey?: string;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { getStorageItem, setStorageItem } from '@/lib/storage.js';

    let {
        ref = $bindable(null),
        message = 'Albums can now be shared with a link that expires.',
        link = { label: 'How it works', href: '#' },
        label = 'Announcement',
        closeLabel = 'Dismiss announcement',
        storageKey = '',
        class: className,
        ...restProps
    }: AnnouncementDismissProps = $props();

    let dismissed = $state(false);
    let closing = $state(false);

    const remembered: Attachment = () => {
        if (storageKey && getStorageItem(storageKey) === 'dismissed') {
            dismissed = true;
        }
    };

    function dismiss(): void {
        closing = true;
        dismissed = true;

        if (storageKey) {
            setStorageItem(storageKey, 'dismissed');
        }
    }
</script>

<aside
    bind:this={ref}
    {@attach remembered}
    data-tlxk="announcement-dismiss"
    aria-label={label}
    hidden={dismissed}
    data-closing={closing || undefined}
    {...restProps}
    class={cn(
        'border-b bg-muted px-4 py-2.5 sm:px-6 [interpolate-size:allow-keywords] [&[hidden]]:hidden motion-safe:data-closing:h-0 motion-safe:data-closing:overflow-clip motion-safe:data-closing:border-b-0 motion-safe:data-closing:py-0 motion-safe:data-closing:opacity-0 motion-safe:data-closing:transition-[height,padding,border-width,opacity,display] motion-safe:data-closing:transition-discrete motion-safe:data-closing:duration-[calc(450ms*var(--motion-tempo,1))] motion-safe:data-closing:ease-[cubic-bezier(0.22,1,0.36,1)]',
        className,
    )}
>
    <div class="mx-auto flex max-w-6xl items-center gap-3">
        <p
            class="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-0.5 text-center text-pretty"
        >
            <span>{message}</span>
            {#if link}
                <a
                    href={link.href}
                    class="rounded-sm font-medium text-[var(--primary-text,var(--primary))] underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {link.label}
                </a>
            {/if}
        </p>
        <button
            type="button"
            aria-label={closeLabel}
            onclick={dismiss}
            class="-me-2 grid size-10 -my-1.5 shrink-0 place-items-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                class="size-4"
            >
                <path d="M6 6l12 12M18 6 6 18" />
            </svg>
        </button>
    </div>
</aside>
