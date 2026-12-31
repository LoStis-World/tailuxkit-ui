<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterRiseLink = { label: string; href: string };

    export type FooterRiseProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        name?: string;
        title?: string;
        description?: string;
        email?: string;
        links?: FooterRiseLink[];
        legal?: FooterRiseLink[];
        copyright?: string;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { ActionButton } from '@/components/action-button';

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/60 motion-reduce:transition-none';

    let {
        ref = $bindable(null),
        brand,
        name = 'Northlight',
        title = 'Come and stay.',
        description = 'Tell us when, and how many you are. A person reads every email.',
        email = 'hello@example.com',
        links = [
            { label: 'Cabins', href: '#' },
            { label: 'Sauna', href: '#' },
            { label: 'Getting here', href: '#' },
            { label: 'Instagram', href: '#' },
        ],
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        effect = 'none',
        class: className,
        ...restProps
    }: FooterRiseProps = $props();

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<footer
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="footer-rise"
    {...restProps}
    class={cn(
        'view-track relative isolate [--view-edge:entry] overflow-clip bg-[oklch(0.16_0_0)] text-white [--rise-cell:5rem] [--rise-glow:var(--primary)]',
        'before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(circle_at_center,var(--rise-glow)_0_1.5px,color-mix(in_oklab,var(--rise-glow)_45%,transparent)_2px,transparent_9px),linear-gradient(to_right,oklch(1_0_0/0.08)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.08)_1px,transparent_1px)] before:bg-position-[calc(50%+var(--rise-cell)/2)_calc(var(--rise-cell)*-0.5),50%_0,0_0] before:bg-size-[calc(var(--rise-cell)*3)_calc(var(--rise-cell)*3),var(--rise-cell)_var(--rise-cell),var(--rise-cell)_var(--rise-cell)] before:mask-[radial-gradient(ellipse_70%_75%_at_50%_40%,#000,transparent)]',
        'after:absolute after:inset-x-[-15%] after:bottom-0 after:-z-1 after:h-64 after:origin-bottom after:bg-[radial-gradient(ellipse_50%_100%_at_50%_100%,var(--rise-glow),color-mix(in_oklab,var(--rise-glow)_45%,transparent)_40%,transparent)] after:view-steps after:[--scale-from:1_0] after:[--scale-to:1_1] after:[--view-from:0.1] after:[--view-steps:view-fade,view-scale]',
        className,
    )}
>
    <div
        class="mx-auto flex max-w-6xl flex-col items-center px-4 pt-24 pb-56 text-center sm:px-6 sm:pt-32"
    >
        <a
            href="/"
            class="rounded-sm font-heading text-xl font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-white/60"
        >
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>
        <Heading display as="h2" class="mt-10 mb-0 text-white">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-md text-pretty text-white/75">
                {description}
            </p>
        {/if}
        {#if email}
            <ActionButton
                size="lg"
                href="mailto:{email}"
                {effect}
                class="mt-10 bg-white text-neutral-900 hover:bg-white/90 focus-visible:ring-white/60"
            >
                {email}
            </ActionButton>
        {/if}

        <div
            class="mt-24 flex w-full flex-col items-center justify-between gap-6 border-t border-white/15 pt-6 text-sm text-white/75 md:flex-row"
        >
            <p>{copyright}</p>
            {#each [{ label: 'Footer', entries: links }, { label: 'Legal', entries: legal }] as group (group.label)}
                {#if group.entries.length}
                    <nav aria-label={group.label}>
                        <ul
                            role="list"
                            class="flex flex-wrap justify-center gap-x-6 gap-y-2"
                        >
                            {#each group.entries as link (link.href + link.label)}
                                <li>
                                    <a href={link.href} class={linkStyles}>
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                {/if}
            {/each}
        </div>
    </div>
</footer>
