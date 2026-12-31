<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactMailProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        email?: string;
        note?: string;
        phone?: string;
        links?: { label: string; href: string }[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Say hello',
        email = 'hello@example.com',
        note = 'We read every message and answer within one working day.',
        phone = '+1 555 0100',
        links = [
            { label: 'LinkedIn', href: '#' },
            { label: 'Instagram', href: '#' },
            { label: 'Dribbble', href: '#' },
        ],
        class: className,
        ...restProps
    }: ContactMailProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="contact-mail"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading as="h2" class="mb-6 text-lg/snug font-medium">{eyebrow}</Heading>
    <div class="@container">
        <a
            href="mailto:{email}"
            style:--chars={email.length}
            class="group relative flex items-center justify-between gap-[0.2em] rounded-sm pb-[0.3em] font-heading text-[clamp(1.5rem,calc(100cqi/(var(--chars)*0.55+1)),9rem)]/[1.1] font-semibold tracking-[-0.03em] [overflow-wrap:anywhere] outline-none before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-right after:scale-x-0 after:bg-primary hover:after:origin-left hover:after:scale-x-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:after:origin-left focus-visible:after:scale-x-100 motion-safe:after:transition-[scale] motion-safe:after:duration-[calc(800ms*var(--motion-tempo,1))] motion-safe:after:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            <span class="min-w-0">{email}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-[0.6em] shrink-0 text-primary motion-safe:transition-[translate] motion-safe:duration-[calc(800ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-hover:translate-x-[0.06em] motion-safe:group-hover:-translate-y-[0.06em]"
            >
                <path d="M7 17 17 7M8 7h9v9" />
            </svg>
        </a>
    </div>
    <div class="mt-8 grid gap-8 sm:grid-cols-3">
        {#if note}
            <p class="text-pretty text-muted-foreground">{note}</p>
        {/if}
        {#if phone}
            <a
                href="tel:{phone.replace(/[^\d+]/g, '')}"
                class="w-fit rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:justify-self-center"
            >
                {phone}
            </a>
        {/if}
        {#if links.length}
            <ul
                role="list"
                class="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end"
            >
                {#each links as link (link.href + link.label)}
                    <li>
                        <a
                            href={link.href}
                            class="rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {link.label}
                        </a>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
</section>
