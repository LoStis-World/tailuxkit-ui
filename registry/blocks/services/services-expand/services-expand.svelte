<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesExpandItem = {
        title: string;
        description: string;
        href: string;
        image?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
        'bg-foreground/12',
        'bg-foreground/18',
        'bg-foreground/9',
        'bg-foreground/15',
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
        class="group/list flex flex-col gap-3 lg:h-[34rem] lg:flex-row"
    >
        {#each items as item, i (item.title)}
            <li
                data-tlxk="services-expand-item"
                class={cn(
                    'group/item relative isolate flex min-h-64 min-w-0 flex-col justify-end overflow-clip rounded-[calc(var(--radius)*2.5)] p-6 transition-[flex-grow] duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none lg:flex-1 lg:hover:grow-[3] lg:has-focus-visible:grow-[3]',
                    i === 0 &&
                        'lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:grow-[3]',
                    tints[i % tints.length],
                    item.image &&
                        'after:absolute after:inset-0 after:-z-1 after:bg-linear-to-t after:from-black/70 after:to-transparent',
                )}
            >
                {#if item.image}
                    <Picture
                        box={0.78}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 30.5}rem, (min-width: 64rem) ${zoom * 42}vw, 100vw`}
                        src={item.image}
                        alt=""
                        loading="lazy"
                        class="absolute inset-0 -z-1 size-full object-cover"
                    />
                {/if}
                <div
                    class={cn(
                        'min-w-0 lg:w-[22rem] lg:max-w-full',
                        item.image && 'text-white',
                    )}
                >
                    <Heading
                        as="h3"
                        class="mb-0 truncate text-2xl text-current"
                    >
                        <a
                            href={item.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {item.title}
                        </a>
                    </Heading>
                    <div
                        class={cn(
                            'grid grid-rows-[1fr] transition-[grid-template-rows] duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none lg:grid-rows-[0fr] lg:group-hover/item:grid-rows-[1fr] lg:group-has-focus-visible/item:grid-rows-[1fr]',
                            i === 0 &&
                                'lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:grid-rows-[1fr]',
                        )}
                    >
                        <p
                            class={cn(
                                'min-h-0 overflow-clip text-pretty transition-opacity duration-150 before:block before:h-2 motion-reduce:transition-none lg:opacity-0 lg:group-hover/item:opacity-100 lg:group-hover/item:delay-150 lg:group-hover/item:duration-400 lg:group-has-focus-visible/item:opacity-100 lg:group-has-focus-visible/item:delay-150 lg:group-has-focus-visible/item:duration-400',
                                i === 0 &&
                                    'lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:opacity-100 lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:delay-150 lg:group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:duration-400',
                            )}
                        >
                            {item.description}
                        </p>
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
