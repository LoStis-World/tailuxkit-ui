<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterContactLink = { label: string; href: string };

    export type FooterContactChannel = {
        label: string;
        value: string;
        href?: string;
        detail?: string;
    };

    export type FooterContactProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        channels?: FooterContactChannel[];
        brand?: string;
        links?: FooterContactLink[];
        copyright?: string;
        navLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        title = 'Talk to a person',
        channels = [
            {
                label: 'Visit',
                value: 'Harbour Street 12, Northport',
                href: '#',
                detail: 'Monday to Friday, 8:00 to 18:00',
            },
            {
                label: 'Call',
                value: '+00 123 456 789',
                href: 'tel:+00123456789',
                detail: 'We pick up within three rings',
            },
            {
                label: 'Write',
                value: 'hello@example.com',
                href: 'mailto:hello@example.com',
                detail: 'Answered within one working day',
            },
        ],
        brand = 'YourProject',
        links = [
            { label: 'Services', href: '#' },
            { label: 'Prices', href: '#' },
            { label: 'Imprint', href: '#' },
            { label: 'Privacy', href: '#' },
        ],
        copyright = '© 2026 YourProject',
        navLabel = 'Footer',
        class: className,
        ...restProps
    }: FooterContactProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-contact"
    {...restProps}
    class={cn('border-t bg-muted/40', className)}
>
    <div class="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-20">
        <p class="font-heading text-2xl font-semibold tracking-tight">
            {title}
        </p>
        <dl
            data-tlxk="footer-contact-channels"
            class="mt-8 grid gap-px overflow-clip rounded-[calc(var(--radius)*3)] border bg-border md:grid-cols-3"
        >
            {#each channels as channel (channel.label)}
                <div
                    class="relative flex flex-col bg-card p-6 text-card-foreground has-[a:hover]:bg-accent sm:p-8"
                >
                    <dt class="text-sm text-muted-foreground">
                        {channel.label}
                    </dt>
                    <dd
                        class="mt-2 font-heading text-xl font-medium [overflow-wrap:anywhere] sm:text-2xl"
                    >
                        {#if channel.href}
                            <a
                                href={channel.href}
                                class="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
                            >
                                {channel.value}
                            </a>
                        {:else}
                            {channel.value}
                        {/if}
                    </dd>
                    {#if channel.detail}
                        <dd class="mt-auto pt-6 text-sm text-muted-foreground">
                            {channel.detail}
                        </dd>
                    {/if}
                </div>
            {/each}
        </dl>
        <div
            class="mt-12 flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
            <p class="font-semibold text-foreground">{brand}</p>
            <nav aria-label={navLabel}>
                <ul role="list" class="flex flex-wrap gap-x-6 gap-y-2">
                    {#each links as item (item.href + item.label)}
                        <li>
                            <a
                                href={item.href}
                                class="rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {item.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
            <p>{copyright}</p>
        </div>
    </div>
</footer>
