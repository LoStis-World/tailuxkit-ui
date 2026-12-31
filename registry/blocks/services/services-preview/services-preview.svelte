<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesPreviewItem = {
        title: string;
        description?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type ServicesPreviewProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        items?: ServicesPreviewItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'What we make',
        description = 'Five things our studio does every week, each with a piece of recent work.',
        items = [
            {
                title: 'Naming',
                description: 'Names people can spell and remember',
                href: '#',
            },
            {
                title: 'Packaging',
                description: 'Boxes, labels and refills',
                href: '#',
            },
            {
                title: 'Signage',
                description: 'Shop fronts, doors and wayfinding',
                href: '#',
            },
            {
                title: 'Websites',
                description: 'Designed and built in one team',
                href: '#',
            },
            {
                title: 'Campaigns',
                description: 'Posters, spots and social posts',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: ServicesPreviewProps = $props();

    const track =
        '[--active:0] has-[li:nth-child(2):hover,li:nth-child(2)_:focus-visible]:[--active:1] has-[li:nth-child(3):hover,li:nth-child(3)_:focus-visible]:[--active:2] has-[li:nth-child(4):hover,li:nth-child(4)_:focus-visible]:[--active:3] has-[li:nth-child(5):hover,li:nth-child(5)_:focus-visible]:[--active:4] has-[li:nth-child(6):hover,li:nth-child(6)_:focus-visible]:[--active:5] has-[li:nth-child(7):hover,li:nth-child(7)_:focus-visible]:[--active:6] has-[li:nth-child(8):hover,li:nth-child(8)_:focus-visible]:[--active:7]';
    const glide =
        'motion-safe:transition-[top,translate] motion-safe:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))]';
</script>

{#snippet picture(item: ServicesPreviewItem, i: number)}
    {#if item.image}
        <Picture
            box={4 / 3}
            sizes={(zoom) =>
                `(min-width: 80rem) ${zoom * 26.5}rem, (min-width: 48rem) ${zoom * 37}vw, ${zoom * 5}rem`}
            src={item.image}
            alt={item.alt ?? ''}
            loading="lazy"
            decoding="async"
            class="size-full object-cover"
        />
    {:else}
        <div
            aria-hidden="true"
            style:--shade="{[14, 22, 11, 18, 26][i % 5]}%"
            class="size-full bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]"
        ></div>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="services-preview"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
        <Heading as="h2" display class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        style:--steps={Math.max(1, items.length - 1)}
        class={cn(
            'mt-12 md:pointer-fine:grid md:pointer-fine:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:pointer-fine:gap-12',
            track,
        )}
    >
        <div class="relative hidden md:pointer-fine:block">
            <div
                data-tlxk="services-preview-frame"
                class={cn(
                    'absolute inset-x-0 top-[calc(var(--active)/var(--steps)*100%)] aspect-4/3 translate-y-[calc(var(--active)/var(--steps)*-100%)] overflow-clip rounded-[calc(var(--radius)*1.5)]',
                    glide,
                )}
            >
                <div
                    class={cn(
                        'h-full translate-y-[calc(var(--active)*-100%)]',
                        glide,
                    )}
                >
                    {#each items as item, i (item.title)}
                        {@render picture(item, i)}
                    {/each}
                </div>
            </div>
        </div>

        <ul
            role="list"
            class="transition-colors duration-300 max-md:divide-y pointer-coarse:divide-y md:pointer-fine:has-[li:hover,:focus-visible]:text-foreground/50"
        >
            {#each items as item, i (item.title)}
                <li
                    class="relative flex items-center gap-4 py-4 transition-colors duration-300 hover:text-foreground has-focus-visible:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring md:pointer-fine:py-5"
                >
                    <div
                        class="aspect-square w-20 shrink-0 overflow-clip rounded-[calc(var(--radius)*0.75)] md:pointer-fine:hidden"
                    >
                        {@render picture(item, i)}
                    </div>
                    <div
                        class="flex min-w-0 flex-1 flex-col gap-x-6 gap-y-1 lg:flex-row lg:items-baseline lg:justify-between"
                    >
                        <Heading as="h3" class="mb-0 text-inherit">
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
                            <p class="text-muted-foreground">
                                {item.description}
                            </p>
                        {/if}
                    </div>
                </li>
            {/each}
        </ul>
    </div>
</section>
