<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesFoldItem = {
        title: string;
        description?: string;
        tags?: string[];
        image?: string;
        alt?: string;
    };

    export type ServicesFoldProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        items?: ServicesFoldItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Services',
        description = 'Four things we do well, from the first sketch to the day the site goes live.',
        items = [
            {
                title: 'Brand identity',
                description:
                    'Name, logo, type and color, with a guide your team will actually open.',
                tags: ['Naming', 'Logo', 'Guidelines'],
            },
            {
                title: 'Websites',
                description:
                    'Designed and built in one team, fast on a phone and easy to edit after launch.',
                tags: ['Design', 'Development', 'CMS'],
            },
            {
                title: 'Product design',
                description:
                    'Flows and screens for apps and dashboards, tested with the people who use them.',
                tags: ['Research', 'Prototypes', 'UI'],
            },
            {
                title: 'Motion',
                description:
                    'Small animations for interfaces and short films for launches and social posts.',
                tags: ['UI motion', 'Launch films'],
            },
        ],
        class: className,
        ...restProps
    }: ServicesFoldProps = $props();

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

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="services-fold"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="flex flex-col gap-6 border-b pb-8 md:flex-row md:items-end md:justify-between"
    >
        <Heading
            as="h2"
            class="mb-0 text-[clamp(3.5rem,1.5rem+10vw,11rem)]/[0.85] font-semibold tracking-[-0.045em]"
        >
            {title}
        </Heading>
        {#if description}
            <p class="max-w-xs text-pretty text-muted-foreground md:mb-3">
                {description}
            </p>
        {/if}
    </div>

    <ol role="list">
        {#each items as item, i (item.title)}
            <li
                class="view-progress border-b [--view-progress-range:entry_0%_entry_100%] [perspective:1400px]"
            >
                <div
                    class="grid origin-top grid-cols-[2.5rem_1fr] gap-x-4 gap-y-5 py-8 [transform:rotateX(calc((1-var(--view-progress))*-82deg))] [filter:brightness(calc(0.55+0.45*var(--view-progress)))] sm:grid-cols-[3.5rem_1fr_14rem] sm:items-start sm:gap-x-8 lg:grid-cols-[4rem_1fr_1fr_16rem]"
                >
                    <span
                        aria-hidden="true"
                        class="pt-1.5 text-sm text-muted-foreground tabular-nums"
                    >
                        {String(i + 1).padStart(2, '0')}
                    </span>
                    <Heading
                        as="h3"
                        class="mb-0 text-[clamp(1.75rem,1.2rem+2vw,3rem)]/[1.05] font-semibold tracking-[-0.03em]"
                    >
                        {item.title}
                    </Heading>
                    <div
                        class="col-start-2 sm:row-start-2 lg:col-start-3 lg:row-start-1 lg:pt-1.5"
                    >
                        {#if item.description}
                            <p class="text-pretty text-muted-foreground">
                                {item.description}
                            </p>
                        {/if}
                        {#if item.tags?.length}
                            <ul role="list" class="mt-4 flex flex-wrap gap-2">
                                {#each item.tags as tag (tag)}
                                    <li
                                        class="rounded-full border px-3 py-1 text-xs font-medium"
                                    >
                                        {tag}
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </div>
                    <div
                        class="col-span-2 sm:col-span-1 sm:col-start-3 sm:row-span-2 sm:row-start-1 lg:col-start-4"
                    >
                        {#if item.image}
                            <img
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                decoding="async"
                                class="aspect-16/9 w-full rounded-[var(--radius)] object-cover sm:aspect-4/3"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                style:--shade="{((i % 5) + 1) * 3 + 4}%"
                                class="aspect-16/9 rounded-[var(--radius)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)] sm:aspect-4/3"
                            ></div>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ol>
</section>
