<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryStackCollection = {
        title: string;
        count?: string;
        href: string;
        images?: PictureSource[];
    };

    export type GalleryStackProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        collections?: GalleryStackCollection[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Collections',
        title = 'Pick a pile and spread it out',
        description = 'Each pile is one trip. Point at it to see the top three pictures.',
        collections = [
            { title: 'Lofoten in March', count: '48 photos', href: '#' },
            { title: 'Night trains', count: '31 photos', href: '#' },
            { title: 'The coast road', count: '62 photos', href: '#' },
        ],
        class: className,
        ...restProps
    }: GalleryStackProps = $props();

    const cards = [
        'z-30 rotate-1 group-hover/stack:rotate-0 group-has-focus-visible/stack:rotate-0',
        'z-20 -rotate-3 group-hover/stack:-translate-x-[38%] group-hover/stack:-rotate-8 group-has-focus-visible/stack:-translate-x-[38%] group-has-focus-visible/stack:-rotate-8',
        'z-10 rotate-4 group-hover/stack:translate-x-[38%] group-hover/stack:rotate-8 group-has-focus-visible/stack:translate-x-[38%] group-has-focus-visible/stack:rotate-8',
    ];
    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-stack"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-16 max-w-2xl text-center">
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

    <ul
        role="list"
        class="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each collections as collection (collection.href + collection.title)}
            <li
                data-tlxk="gallery-stack-item"
                class="group/stack relative flex flex-col items-center"
            >
                <div
                    aria-hidden="true"
                    class="grid w-[min(62vw,14rem)] [&>*]:col-start-1 [&>*]:row-start-1"
                >
                    {#each cards as card, i (i)}
                        {const src = $derived(collection.images?.[i])}
                        <div
                            class={cn(
                                'aspect-[4/5] origin-bottom bg-card p-2 shadow-[0_2px_4px_oklch(0_0_0/0.06),0_18px_36px_-18px_oklch(0_0_0/0.4)] ring-1 ring-foreground/5 transition-[rotate,translate] duration-[calc(800ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none',
                                card,
                            )}
                        >
                            {#if src}
                                <Picture
                                    box={4 / 5}
                                    sizes={(zoom) =>
                                        `min(${zoom * 62}vw, ${zoom * 14}rem)`}
                                    {src}
                                    alt=""
                                    loading="lazy"
                                    class="size-full object-cover"
                                />
                            {:else}
                                <div class={cn('size-full', tints[i])}></div>
                            {/if}
                        </div>
                    {/each}
                </div>
                <Heading as="h3" class="mt-10 mb-0 text-center text-xl">
                    <a
                        href={collection.href}
                        class="rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {collection.title}
                    </a>
                </Heading>
                {#if collection.count}
                    <p class="mt-1 text-muted-foreground">
                        {collection.count}
                    </p>
                {/if}
            </li>
        {/each}
    </ul>
</section>
