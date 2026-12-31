<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesFoldItem = {
        title: string;
        description?: string;
        tags?: string[];
        image?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
                class="view-progress border-b [--view-progress-range:entry_0%_entry_100%] perspective-[1400px]"
            >
                <div
                    class="grid origin-top gap-x-4 gap-y-5 py-8 rotate-x-[calc((1-var(--view-progress))*-82deg)] brightness-[calc(0.55+0.45*var(--view-progress))] sm:grid-cols-[1fr_16rem] sm:grid-rows-[auto_1fr] lg:grid-rows-none sm:items-start sm:gap-x-8 lg:grid-cols-[1fr_1fr_20rem]"
                >
                    <Heading
                        as="h3"
                        class="mb-0 text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]/[1.1]"
                    >
                        {item.title}
                    </Heading>
                    <div
                        class="sm:row-start-2 lg:col-start-2 lg:row-start-1 lg:pt-1.5"
                    >
                        {#if item.description}
                            <p class="text-pretty text-muted-foreground">
                                {item.description}
                            </p>
                        {/if}
                        {#if item.tags?.length}
                            <ul
                                role="list"
                                class="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-medium"
                            >
                                {#each item.tags as tag (tag)}
                                    <li>{tag}</li>
                                {/each}
                            </ul>
                        {/if}
                    </div>
                    <div
                        class="sm:col-start-2 sm:row-span-2 sm:row-start-1 lg:col-start-3"
                    >
                        {#if item.image}
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 20}rem, (min-width: 48rem) ${zoom * 34}vw, 92vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                decoding="async"
                                class="aspect-16/9 w-full rounded-[calc(var(--radius)*1.5)] object-cover sm:aspect-4/3"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                style:--shade="{12 + (i % 4) * 5}%"
                                class="aspect-16/9 rounded-[calc(var(--radius)*1.5)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)] sm:aspect-4/3"
                            ></div>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ol>
</section>
