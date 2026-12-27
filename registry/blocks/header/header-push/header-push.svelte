<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderPushGroup = { title: string; links: HeaderLink[] };

    export type HeaderPushPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderPushProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        groups?: HeaderPushGroup[];
        cta?: ActionLink;
        menuLabel?: string;
        closeLabel?: string;
        position?: HeaderPushPosition;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        groups = [
            {
                title: 'Services',
                links: [
                    { label: 'Technology', href: '#' },
                    { label: 'Safety', href: '#' },
                    { label: 'Logistics', href: '#' },
                ],
            },
            {
                title: 'Company',
                links: [
                    { label: 'About us', href: '#' },
                    { label: 'Blog', href: '#' },
                    { label: 'Contact', href: '#' },
                ],
            },
            {
                title: 'Careers',
                links: [
                    { label: 'Join the team', href: '#' },
                    { label: 'Open roles', href: '#' },
                ],
            },
        ],
        cta = { label: 'Get in touch', href: '#' },
        menuLabel = 'Menu',
        closeLabel = 'Close',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderPushProps = $props();

    const dismiss: Attachment<HTMLDetailsElement> = (details) => {
        const offKey = on(document, 'keydown', (event) => {
            if (event.key === 'Escape' && details.open) {
                details.open = false;
                details.querySelector('summary')?.focus();
            }
        });

        const offClick = on(details, 'click', (event) => {
            if ((event.target as Element).closest('a')) {
                details.open = false;
            }
        });

        return () => {
            offKey();
            offClick();
        };
    };
</script>

{#snippet logo()}
    {#if brand}
        {@render brand()}
    {:else}
        {name}
    {/if}
{/snippet}

<header
    bind:this={ref}
    data-tlxk="header-push"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'bg-foreground text-background',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6"
    >
        <a href="/" class="font-semibold">{@render logo()}</a>
        <div class="mr-28 ml-auto flex items-center gap-3">
            {@render actions?.()}
            <ActionButton
                href={cta.href}
                variant={cta.variant}
                effect={cta.effect ?? 'none'}
                class={cn(
                    'rounded-full px-4 focus-visible:ring-background/60 max-sm:hidden',
                    cta.variant === 'link' && 'text-current',
                    !cta.variant &&
                        'border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background',
                )}
            >
                {cta.label}
            </ActionButton>
        </div>
    </div>

    <details
        {@attach dismiss}
        class="group/push details-content:grid details-content:grid-rows-[0fr] open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-500 motion-safe:details-content:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))]"
    >
        <summary
            class="absolute top-3 right-[max(1rem,calc((100%-72rem)/2+1rem))] flex h-10 cursor-pointer list-none items-center gap-2 rounded-full bg-background px-4 text-sm font-medium text-foreground transition-opacity outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-background/60 sm:right-[max(1.5rem,calc((100%-72rem)/2+1.5rem))] [&::-webkit-details-marker]:hidden"
        >
            <span class="group-open/push:hidden">{menuLabel}</span>
            <span class="hidden group-open/push:inline">{closeLabel}</span>
            <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                class="size-4 transition-transform duration-300 group-open/push:rotate-45 motion-reduce:transition-none"
            >
                <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                />
            </svg>
        </summary>

        <div class="min-h-0 overflow-hidden">
            <nav
                aria-label="Primary"
                class="mx-auto grid max-h-[calc(100dvh-4rem)] w-full max-w-6xl gap-8 overflow-y-auto overscroll-contain px-4 pt-6 pb-12 sm:grid-cols-3 sm:px-6 sm:pt-10 sm:pb-16"
            >
                {#each groups as group (group.title)}
                    <div>
                        <p
                            class="mb-3 text-xs font-medium tracking-widest text-background/70 uppercase"
                        >
                            {group.title}
                        </p>
                        <ul role="list" class="flex flex-col gap-1">
                            {#each group.links as link (link.href + link.label)}
                                <li>
                                    <a
                                        href={link.href}
                                        class="inline-block rounded-sm py-0.5 text-xl font-medium transition-colors hover:text-background/70 focus-visible:ring-[3px] focus-visible:ring-background/60 focus-visible:outline-none sm:text-2xl"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </div>
                {/each}
            </nav>
        </div>
    </details>
</header>
