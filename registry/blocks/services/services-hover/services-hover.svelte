<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesHoverImage = { src: PictureSource; alt?: string };

    export type ServicesHoverItem = {
        title: string;
        description?: string;
        details?: string;
        href?: string;
        images?: ServicesHoverImage[];
    };

    export type ServicesHoverProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: ServicesHoverItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'What we do',
        title = 'Four ways we can help',
        description = 'Most projects use two or three of these. Each one opens to show what it includes.',
        items = [
            {
                title: 'Strategy',
                description: 'Where you stand and where to go next.',
                details:
                    'Interviews with your team and customers, a look at the competition and a short plan you can act on the week after.',
                href: '#',
            },
            {
                title: 'Identity',
                description: 'A name, a logo and a voice that fit.',
                details:
                    'Logo, type, color and tone of voice, delivered as a guide with templates for slides, documents and social posts.',
                href: '#',
            },
            {
                title: 'Digital',
                description: 'Websites and apps people enjoy using.',
                details:
                    'Design and development in one team, tested on real phones, with a CMS your marketing team can use without us.',
                href: '#',
            },
            {
                title: 'Spaces',
                description: 'Shops, offices and fair stands.',
                details:
                    'Signage, wayfinding and interiors that carry the brand from the screen into the room.',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: ServicesHoverProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="services-hover"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="mt-12 border-t">
        {#each items as item, i (item.title)}
            <li
                class="group/row relative border-b before:absolute before:inset-y-0 before:left-0 before:w-1 before:origin-top before:scale-y-0 before:bg-primary has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring motion-safe:before:transition-transform motion-safe:before:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] pointer-fine:hover:bg-muted/50 pointer-fine:hover:before:scale-y-100 pointer-fine:has-[a:focus-visible]:before:scale-y-100"
            >
                <div
                    class="grid grid-cols-[1fr_auto] items-baseline gap-x-4 px-2 py-7 motion-safe:transition-transform motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] md:gap-x-8 pointer-fine:group-hover/row:translate-x-3 pointer-fine:group-has-[a:focus-visible]/row:translate-x-3"
                >
                    <Heading as="h3" class="mb-0">
                        {#if item.href}
                            <a
                                href={item.href}
                                class="outline-none after:absolute after:inset-0"
                            >
                                {item.title}
                            </a>
                        {:else}
                            {item.title}
                        {/if}
                    </Heading>
                    {#if item.description}
                        <p
                            class="col-start-1 row-start-2 mt-2 text-pretty text-muted-foreground md:col-start-2 md:row-start-1 md:mt-0"
                        >
                            {item.description}
                        </p>
                    {/if}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.75"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="col-start-2 row-start-1 size-6 self-center text-muted-foreground motion-safe:transition-transform motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:col-start-3 pointer-fine:group-hover/row:-rotate-45 pointer-fine:group-hover/row:text-primary pointer-fine:group-has-[a:focus-visible]/row:-rotate-45"
                    >
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>

                    <div
                        class={cn(
                            'col-span-full grid grid-rows-[1fr] md:col-span-2 motion-safe:transition-[grid-template-rows] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]',
                            item.href &&
                                'pointer-fine:grid-rows-[0fr] pointer-fine:group-hover/row:grid-rows-[1fr] pointer-fine:group-has-[a:focus-visible]/row:grid-rows-[1fr]',
                        )}
                    >
                        <div class="min-h-0 overflow-hidden">
                            <div
                                class={cn(
                                    'grid gap-6 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8',
                                    item.href &&
                                        'motion-safe:transition-opacity motion-safe:duration-150 pointer-fine:opacity-0 pointer-fine:group-hover/row:opacity-100 pointer-fine:group-hover/row:delay-100 pointer-fine:group-hover/row:duration-400 pointer-fine:group-has-[a:focus-visible]/row:opacity-100 pointer-fine:group-has-[a:focus-visible]/row:delay-100 pointer-fine:group-has-[a:focus-visible]/row:duration-400',
                                )}
                            >
                                {#if item.details}
                                    <p
                                        class="max-w-md text-pretty text-muted-foreground"
                                    >
                                        {item.details}
                                    </p>
                                {/if}
                                <div
                                    class="grid grid-cols-3 gap-3 md:col-start-2"
                                >
                                    {#if item.images?.length}
                                        {#each item.images.slice(0, 3) as image, n (n)}
                                            <Picture
                                                box={4 / 3}
                                                sizes={(zoom) =>
                                                    `(min-width: 80rem) ${zoom * 16}rem, (min-width: 48rem) ${zoom * 21}vw, ${zoom * 31}vw`}
                                                src={image.src}
                                                alt={image.alt ?? ''}
                                                loading="lazy"
                                                decoding="async"
                                                class="aspect-4/3 w-full rounded-[calc(var(--radius)*1.25)] object-cover"
                                            />
                                        {/each}
                                    {:else}
                                        {#each { length: 3 }, n (n)}
                                            <div
                                                aria-hidden="true"
                                                style:--shade="{(((i + n) % 5) +
                                                    1) *
                                                    3 +
                                                    4}%"
                                                class="aspect-4/3 rounded-[calc(var(--radius)*1.25)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)]"
                                            ></div>
                                        {/each}
                                    {/if}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
