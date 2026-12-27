<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TocItem = { id: string; text: string; level?: number };

    export type TableOfContentsProps = WithElementRef<
        Omit<HTMLAttributes<HTMLElement>, 'title'>
    > & {
        items?: TocItem[];
        container?: string;
        headings?: string;
        title?: string;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        items,
        container = 'main',
        headings = 'h2, h3',
        title = 'On this page',
        class: className,
        ...restProps
    }: TableOfContentsProps = $props();

    const uid = $props.id();

    let found = $state<TocItem[]>([]);

    const entries = $derived(items ?? found);
    const topLevel = $derived(
        Math.min(...entries.map((entry) => entry.level ?? 2)),
    );

    const scan: Attachment = () => {
        if (items) {
            return;
        }

        const root = document.querySelector(container);

        if (!root) {
            return;
        }

        let stop: (() => void) | undefined;
        let active = true;

        import('./scan-headings.js').then(({ scanHeadings }) => {
            if (active) {
                stop = scanHeadings(root, headings, (next) => (found = next));
            }
        });

        return () => {
            active = false;
            stop?.();
        };
    };

    const spy: Attachment<HTMLElement> = (nav) => {
        if (entries.length === 0) {
            return;
        }

        if (CSS.supports('scroll-target-group', 'auto')) {
            let frame = 0;

            const announce = () => {
                for (const link of nav.querySelectorAll('a')) {
                    link.ariaCurrent = link.matches(':target-current')
                        ? 'location'
                        : null;
                }
            };

            const schedule = () => {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(() => {
                    frame = requestAnimationFrame(announce);
                });
            };

            window.addEventListener('scrollend', schedule);
            schedule();

            return () => {
                cancelAnimationFrame(frame);
                window.removeEventListener('scrollend', schedule);
            };
        }

        let stop: (() => void) | undefined;
        let active = true;

        import('./scroll-spy.js').then(({ scrollSpy }) => {
            if (active) {
                stop = scrollSpy(nav);
            }
        });

        return () => {
            active = false;
            stop?.();
        };
    };
</script>

<nav
    bind:this={ref}
    aria-labelledby="{uid}-title"
    data-tlxk="table-of-contents"
    hidden={entries.length === 0}
    {...restProps}
    {@attach scan}
    {@attach spy}
    class={cn('text-sm [scroll-target-group:auto]', className)}
>
    <p
        id="{uid}-title"
        class="mb-2 text-xs font-medium tracking-wide text-foreground/70 uppercase"
    >
        {title}
    </p>
    <ul
        role="list"
        class="relative border-l [anchor-scope:--toc] before:pointer-events-none before:absolute before:-left-px before:w-0.5 before:bg-foreground before:[position-anchor:--toc] supports-[anchor-scope:--a]:before:top-[anchor(top)] supports-[anchor-scope:--a]:before:bottom-[anchor(bottom)] supports-[anchor-scope:--a]:before:content-[''] motion-safe:before:transition-[top,bottom] motion-safe:before:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))]"
    >
        {#each entries as entry (entry.id)}
            <li>
                <a
                    href="#{entry.id}"
                    data-tlxk="table-of-contents-link"
                    style:--toc-depth={(entry.level ?? 2) - topLevel}
                    class="-ml-px block border-l border-transparent py-1 pr-2 pl-[calc(0.75rem+var(--toc-depth)*0.75rem)] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/50 [&:target-current]:text-foreground [&:target-current]:[anchor-name:--toc] not-supports-[scroll-target-group:auto]:aria-[current=location]:text-foreground not-supports-[scroll-target-group:auto]:aria-[current=location]:[anchor-name:--toc] not-supports-[anchor-scope:--a]:aria-[current=location]:border-foreground"
                >
                    {entry.text}
                </a>
            </li>
        {/each}
    </ul>
</nav>
