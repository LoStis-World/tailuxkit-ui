<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesExpandItem = {
        title: string;
        description: string;
        href: string;
        image?: string;
    };

    export type ServicesExpandProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        items?: ServicesExpandItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'What we do',
        title = 'Point at a service to open it',
        items = [
            {
                title: 'Strategy',
                description:
                    'Interviews, a look at the competition and a short plan you can act on the week after.',
                href: '#',
            },
            {
                title: 'Identity',
                description:
                    'Logo, type, color and tone of voice, with templates for everything you print or post.',
                href: '#',
            },
            {
                title: 'Digital',
                description:
                    'Websites and apps designed and built in one team, tested on real phones.',
                href: '#',
            },
            {
                title: 'Spaces',
                description:
                    'Signage, wayfinding and interiors that carry the brand into the room.',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: ServicesExpandProps = $props();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="services-expand"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ul
        role="list"
        class="group/list flex flex-col gap-3 lg:h-[30rem] lg:flex-row"
    >
        {#each items as item, i (item.title)}
            <li
                data-tlxk="services-expand-item"
                class={cn(
                    'group/item relative isolate flex min-h-64 min-w-0 flex-col justify-end overflow-clip rounded-[calc(var(--radius)*2.5)] p-6 transition-[flex-grow] duration-500 ease-out has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none lg:flex-1 lg:hover:grow-[3] lg:has-focus-visible:grow-[3]',
                    i === 0 &&
                        'lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:grow-[3]',
                    tints[i % tints.length],
                )}
            >
                {#if item.image}
                    <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        class="absolute inset-0 -z-1 size-full object-cover"
                    />
                    <div
                        aria-hidden="true"
                        class="absolute inset-0 -z-1 bg-linear-to-t from-black/70 to-transparent"
                    ></div>
                {/if}
                <div
                    class={cn(
                        'min-w-0 lg:w-[22rem] lg:max-w-full',
                        item.image && 'text-white',
                    )}
                >
                    <span
                        aria-hidden="true"
                        class="tabular-nums text-xs opacity-70"
                    >
                        {String(i + 1).padStart(2, '0')}
                    </span>
                    <Heading
                        as="h3"
                        class="mt-2 mb-0 truncate text-2xl font-semibold tracking-tight text-current"
                    >
                        <a
                            href={item.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {item.title}
                        </a>
                    </Heading>
                    <p
                        class={cn(
                            'mt-2 text-pretty opacity-80 transition-opacity duration-150 motion-reduce:transition-none lg:opacity-0 lg:group-hover/item:opacity-80 lg:group-hover/item:delay-150 lg:group-hover/item:duration-300 lg:group-has-focus-visible/item:opacity-80 lg:group-has-focus-visible/item:delay-150 lg:group-has-focus-visible/item:duration-300',
                            i === 0 &&
                                'lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:opacity-80 lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:delay-150 lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:duration-300',
                        )}
                    >
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
