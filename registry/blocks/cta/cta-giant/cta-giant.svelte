<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaGiantProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        lead?: string;
        label?: string;
        href?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        lead = 'You scrolled all the way down here. There is only one thing left to do.',
        label = 'Book a table',
        href = '#',
        note = 'Open Wednesday to Sunday from six.',
        class: className,
        ...restProps
    }: CtaGiantProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-giant"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    {#if lead}
        <p
            class="mx-auto mb-12 max-w-xl text-center text-xl text-balance text-muted-foreground"
        >
            {lead}
        </p>
    {/if}
    <h2 class="@container">
        <a
            {href}
            data-tlxk="cta-giant-link"
            class="group relative isolate flex items-center justify-between gap-[4cqw] overflow-clip rounded-[min(12cqw,8rem)] bg-primary py-[7cqw] ps-[7cqw] pe-[5cqw] font-heading text-[clamp(2.25rem,10.5cqw,8.5rem)]/[0.95] font-bold tracking-tighter text-primary-foreground ring-ring/50 outline-none [--dot-r:7cqw] before:absolute before:inset-0 before:-z-1 before:bg-foreground before:[clip-path:circle(var(--dot-r)_at_var(--dot-x)_50%)] [--dot-x:calc(100%-12cqw)] rtl:[--dot-x:12cqw] hover:text-background hover:[--dot-r:92cqw] focus-visible:text-background focus-visible:ring-[6px] focus-visible:[--dot-r:92cqw] motion-safe:transition-colors motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:before:transition-[clip-path] motion-safe:before:duration-1000 motion-safe:before:ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
            <span class="min-w-0 text-balance">{label}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-[14cqw] shrink-0 p-[3.5cqw] text-background rtl:-scale-x-100"
            >
                <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
        </a>
    </h2>
    {#if note}
        <p class="mt-8 text-center text-sm text-muted-foreground">{note}</p>
    {/if}
</section>
