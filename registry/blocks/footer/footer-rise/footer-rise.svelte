<script lang="ts" module>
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        brand,
        name = 'Fieldnote',
        title = 'Let’s talk.',
        description = 'Tell us what you are working on. A person reads every mail.',
        email = 'hello@example.com',
        links = [
            { label: 'Work', href: '#' },
            { label: 'Studio', href: '#' },
            { label: 'Journal', href: '#' },
            { label: 'Instagram', href: '#' },
        ],
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Fieldnote`,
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
        'view-progress relative isolate overflow-clip bg-[oklch(0.16_0_0)] text-white [--rise-cell:5rem] [--rise-glow:var(--primary)] [--view-progress-range:entry_10%_entry_100%]',
        'before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(circle_at_center,var(--rise-glow)_0_1.5px,color-mix(in_oklab,var(--rise-glow)_45%,transparent)_2px,transparent_9px),linear-gradient(to_right,oklch(1_0_0/0.08)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.08)_1px,transparent_1px)] before:[background-position:calc(50%+var(--rise-cell)/2)_calc(var(--rise-cell)*-0.5),50%_0,0_0] before:[background-size:calc(var(--rise-cell)*3)_calc(var(--rise-cell)*3),var(--rise-cell)_var(--rise-cell),var(--rise-cell)_var(--rise-cell)] before:[mask-image:radial-gradient(ellipse_70%_75%_at_50%_40%,#000,transparent)]',
        'after:absolute after:inset-x-[-15%] after:bottom-0 after:-z-1 after:h-64 after:origin-bottom after:bg-[radial-gradient(ellipse_50%_100%_at_50%_100%,var(--rise-glow),color-mix(in_oklab,var(--rise-glow)_45%,transparent)_40%,transparent)] after:opacity-(--view-progress) after:[scale:1_var(--view-progress)]',
        className,
    )}
>
    <div
        class="mx-auto flex max-w-6xl flex-col items-center px-4 pt-24 pb-56 text-center sm:px-6 sm:pt-32"
    >
        <a href="/" class="font-semibold">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>
        <Heading
            as="h2"
            class="mt-10 mb-0 text-[clamp(3.25rem,1.5rem+8vw,8.5rem)]/[0.95] tracking-tighter text-white"
        >
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-md text-lg text-pretty text-white/75">
                {description}
            </p>
        {/if}
        {#if email}
            <a
                href="mailto:{email}"
                class="mt-10 rounded-full bg-white px-6 py-3 font-medium text-neutral-900 transition-[background-color,scale] duration-[calc(160ms*var(--motion-tempo,1))] outline-none hover:bg-white/90 focus-visible:ring-[3px] focus-visible:ring-white/60 motion-safe:active:scale-97"
            >
                {email}
            </a>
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
                                    <a
                                        href={link.href}
                                        class="rounded-sm transition-colors outline-none hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/60"
                                    >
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
