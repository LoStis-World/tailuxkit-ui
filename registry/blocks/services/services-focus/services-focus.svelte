<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesFocusItem = {
        title: string;
        subtitle?: string;
        description: string;
        tags?: string[];
        href?: string;
    };

    export type ServicesFocusProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: ServicesFocusItem[];
        media?: Snippet<[ServicesFocusItem, number]>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'One studio, one process',
        description = 'Book a single service or the whole way from idea to launch. Each row is one part of it.',
        items = [
            {
                title: 'Strategy',
                subtitle: 'Product discovery',
                description:
                    'We turn your idea into a clear plan before anything is built.',
                tags: ['Research', 'Roadmap', 'MVP'],
                href: '#',
            },
            {
                title: 'UX',
                subtitle: 'User experience',
                description:
                    'We talk to your users so the product makes sense from the first click.',
                tags: ['Interviews', 'Flows', 'Prototypes'],
                href: '#',
            },
            {
                title: 'Interface',
                subtitle: 'UI and brand',
                description:
                    'A clean interface with a clear identity that people trust.',
                tags: ['UI design', 'Brand', 'Design system'],
                href: '#',
            },
            {
                title: 'Development',
                subtitle: 'Front end and back end',
                description:
                    'Fast, reliable code that is ready to grow with you.',
                tags: ['Front end', 'API', 'CMS'],
                href: '#',
            },
            {
                title: 'Search',
                subtitle: 'SEO',
                description:
                    'Pages that rank, load fast and bring in the right visitors.',
                tags: ['Keywords', 'Speed', 'Content'],
                href: '#',
            },
            {
                title: 'Care',
                subtitle: 'After launch',
                description:
                    'Updates, backups and fixes from the team that built it.',
                tags: ['Hosting', 'Updates', 'Support'],
                href: '#',
            },
        ],
        media,
        class: className,
        ...restProps
    }: ServicesFocusProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="services-focus"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-24 sm:px-6', className)}
>
    <div class="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading
                as="h2"
                class="mb-0 text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
                {title}
            </Heading>
        </div>
        {#if description}
            <p class="text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ol class="border-t">
        {#each items as item, i (item.title)}
            <li
                data-tlxk="services-focus-item"
                class={cn(
                    'view-progress relative grid gap-4 border-b py-8 [--focus-off:0] md:grid-cols-[3rem_minmax(0,1fr)_8rem_minmax(0,1.2fr)_2.5rem] md:items-center md:gap-8',
                    'opacity-[max(0.3,1-var(--focus-off)*1.8)] blur-[calc(var(--focus-off)*14px)] has-focus-visible:[--focus-off:0]!',
                    i === items.length - 1
                        ? '[--view-progress-range:entry_0%_entry_100%] supports-[animation-timeline:view()]:motion-safe:[--focus-off:max(0,1-var(--view-progress)-0.12)]'
                        : 'supports-[animation-timeline:view()]:motion-safe:[--focus-off:max(0,max(2*var(--view-progress)-1,1-2*var(--view-progress))-0.12)]',
                )}
            >
                <span
                    class="text-sm text-muted-foreground tabular-nums md:self-start md:pt-2"
                >
                    {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 text-3xl font-medium tracking-tight sm:text-4xl"
                    >
                        {item.title}
                    </Heading>
                    {#if item.subtitle}
                        <p class="mt-1 text-sm text-muted-foreground">
                            {item.subtitle}
                        </p>
                    {/if}
                </div>
                <div
                    aria-hidden="true"
                    class="hidden aspect-4/3 overflow-hidden rounded-xl opacity-[calc(1-var(--focus-off)*8)] md:block"
                >
                    {#if media}
                        {@render media(item, i)}
                    {:else}
                        <div class="size-full bg-muted"></div>
                    {/if}
                </div>
                <div>
                    <p class="text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                    {#if item.tags?.length}
                        <ul class="mt-3 flex flex-wrap gap-1.5">
                            {#each item.tags as tag (tag)}
                                <li
                                    class="rounded-full border px-2.5 py-0.5 text-xs"
                                >
                                    {tag}
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </div>
                {#if item.href}
                    <a
                        data-tlxk="services-focus-link"
                        href={item.href}
                        class="grid size-10 place-items-center rounded-full border transition-colors outline-none after:absolute after:inset-0 hover:bg-foreground hover:text-background focus-visible:ring-[3px] focus-visible:ring-ring/50 max-md:absolute max-md:top-8 max-md:right-0"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                        <span class="sr-only">More about {item.title}</span>
                    </a>
                {/if}
            </li>
        {/each}
    </ol>
</section>
