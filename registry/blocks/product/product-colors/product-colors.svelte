<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductColor = {
        name: string;
        color: string;
        description?: string;
        href: string;
    };

    export type ProductColorsProps<T extends ProductColor = ProductColor> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            colors?: T[];
            linkLabel?: string;
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends ProductColor = ProductColor">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Shop by color',
        title = 'Three colors, one switch',
        description = 'The same dimmer in three finishes. Each plate is powder coated and matches the knob.',
        colors = [
            {
                name: 'Haze',
                color: '#a9b1b6',
                description: 'A cool grey for white and concrete walls.',
                href: '#',
            },
            {
                name: 'Clay',
                color: '#b5655a',
                description: 'Warm red that sits well next to wood.',
                href: '#',
            },
            {
                name: 'Moss',
                color: '#3f5246',
                description: 'Deep green for dark and painted rooms.',
                href: '#',
            },
        ] as T[],
        linkLabel = 'Shop',
        media,
        class: className,
        ...restProps
    }: ProductColorsProps<T> = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="product-colors"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto max-w-2xl text-center">
        {#if eyebrow}
            <p
                class="mb-4 text-sm font-medium tracking-widest text-primary uppercase"
            >
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="mt-12 grid gap-6 sm:grid-cols-3">
        {#each colors as item, i (item.name)}
            <li
                class="group relative flex flex-col rounded-[calc(var(--radius)*1.5)] outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring"
            >
                <div
                    style:--swatch={item.color}
                    class="grid aspect-square place-items-center overflow-clip rounded-[calc(var(--radius)*1.5)] bg-muted [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if media}
                        {@render media(item, i)}
                    {:else}
                        <div
                            aria-hidden="true"
                            class="relative aspect-[3/4] w-1/2 rounded-md bg-(--swatch) shadow-[inset_0_1px_0_oklch(1_0_0/0.25),0_24px_40px_-18px_oklch(0_0_0/0.5)] transition-transform duration-500 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] group-hover:-translate-y-1 motion-reduce:transition-none"
                        >
                            <span
                                class="absolute top-1/2 left-1/2 size-[38%] -translate-1/2 rounded-full bg-(--swatch) shadow-[inset_0_2px_3px_oklch(1_0_0/0.3),0_6px_10px_oklch(0_0_0/0.35)]"
                            ></span>
                        </div>
                    {/if}
                </div>
                <div class="mt-4 flex items-baseline justify-between gap-4">
                    <Heading as="h3" class="mb-0 text-lg font-semibold">
                        <a
                            href={item.href}
                            class="static outline-none after:absolute after:inset-0"
                        >
                            {item.name}
                        </a>
                    </Heading>
                    <span
                        aria-hidden="true"
                        class="text-sm text-muted-foreground underline-offset-4 group-hover:underline"
                    >
                        {linkLabel} →
                    </span>
                </div>
                {#if item.description}
                    <p class="mt-1 text-sm text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                {/if}
            </li>
        {/each}
    </ul>
</section>
