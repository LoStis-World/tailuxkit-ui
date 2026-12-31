<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementRibbonProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        tag?: string;
        message?: string;
        link?: { label: string; href: string };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        tag = 'New',
        message = 'Shared albums now hold up to 50 people.',
        link = { label: 'Make one', href: '#' },
        class: className,
        ...restProps
    }: AnnouncementRibbonProps = $props();
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-ribbon"
    aria-label={tag || undefined}
    {...restProps}
    class={cn('flex justify-center px-4 py-6', className)}
>
    <div
        class="group/ribbon relative flex max-w-full items-center gap-3 bg-primary py-3 ps-8 pe-8 text-primary-foreground [clip-path:polygon(0_0,100%_0,calc(100%-0.9rem)_50%,100%_100%,0_100%,0.9rem_50%)] sm:gap-4 sm:ps-10 sm:pe-10"
    >
        {#if tag}
            <span
                class="shrink-0 rounded-full bg-primary-foreground px-2.5 py-0.5 text-sm font-medium text-primary"
            >
                {tag}
            </span>
        {/if}
        <p class="min-w-0 text-pretty">
            {message}
            {#if link}
                <a
                    href={link.href}
                    class="ms-1 inline-flex items-center gap-1.5 font-medium whitespace-nowrap underline-offset-4 outline-none after:absolute after:inset-0 hover:underline focus-visible:underline"
                >
                    {link.label}
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        class="size-4 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/ribbon:translate-x-1"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </a>
            {/if}
        </p>
    </div>
</aside>
