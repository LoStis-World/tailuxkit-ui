<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { Hotspot } from '@/components/hotspots';

    export type ProductLink = { label: string; href: string };

    export type ProductVariant = {
        name: string;
        color: string;
        image?: PictureSource;
    };

    export type ProductShowcaseProps<
        T extends ProductVariant = ProductVariant,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        badge?: string;
        title?: string;
        description?: string;
        primary?: ProductLink;
        secondary?: ProductLink | null;
        rating?: string;
        watermark?: string;
        hotspots?: Hotspot[];
        variants?: T[];
        media?: Snippet<[item: T, index: number]>;
        price?: string;
        actions?: Snippet;
    };
</script>

<script lang="ts" generics="T extends ProductVariant = ProductVariant">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Hotspots } from '@/components/hotspots';
    import { Picture } from '@/components/picture';

    const showVariant = [
        'group-has-[[data-variant="0"]:checked]/product:opacity-100',
        'group-has-[[data-variant="1"]:checked]/product:opacity-100',
        'group-has-[[data-variant="2"]:checked]/product:opacity-100',
        'group-has-[[data-variant="3"]:checked]/product:opacity-100',
        'group-has-[[data-variant="4"]:checked]/product:opacity-100',
        'group-has-[[data-variant="5"]:checked]/product:opacity-100',
    ];

    const defaultVariants: ProductVariant[] = [
        { name: 'Sand', color: '#d9cbb4' },
        { name: 'Graphite', color: '#3b3d42' },
        { name: 'Clay', color: '#c0674a' },
    ];

    const defaultHotspots: Hotspot[] = [
        { x: 50, y: 25, label: 'Light ring shows the volume', side: 'right' },
        { x: 54, y: 52, label: 'Fabric from recycled bottles', side: 'left' },
        { x: 50, y: 77, label: 'A dial you can feel', side: 'right' },
        { x: 46, y: 87, label: 'Rubber base, no rattle', side: 'left' },
    ];

    let {
        ref = $bindable(null),
        badge = 'New',
        title = 'Tide One',
        description = 'A speaker for the kitchen shelf. Small enough for a corner, loud enough for a dinner party.',
        primary = { label: 'Buy now', href: '#' },
        secondary = { label: 'Learn more', href: '#' },
        rating = '4.8 from 1,240 reviews',
        watermark = 'ONE',
        hotspots = defaultHotspots,
        variants = defaultVariants as T[],
        price = 'From €149',
        actions,
        media,
        class: className,
        ...restProps
    }: ProductShowcaseProps<T> = $props();

    const uid = $props.id();
</script>

{#snippet speaker(color: string)}
    <svg viewBox="0 0 200 260" class="h-[85%] w-auto" aria-hidden="true">
        <defs>
            <pattern
                id="{uid}-mesh"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
            >
                <circle cx="3.5" cy="3.5" r="1.5" fill="oklch(0 0 0 / 0.2)" />
            </pattern>
            <linearGradient id="{uid}-shine" x1="0" x2="1">
                <stop offset="0" stop-color="white" stop-opacity="0.35" />
                <stop offset="0.35" stop-color="white" stop-opacity="0" />
                <stop offset="0.8" stop-color="black" stop-opacity="0" />
                <stop offset="1" stop-color="black" stop-opacity="0.25" />
            </linearGradient>
        </defs>
        <ellipse cx="100" cy="246" rx="62" ry="8" fill="oklch(0 0 0 / 0.25)" />
        <rect x="50" y="20" width="100" height="222" rx="48" fill={color} />
        <rect
            x="56"
            y="78"
            width="88"
            height="118"
            rx="10"
            fill="url(#{uid}-mesh)"
        />
        <rect
            x="62"
            y="50"
            width="76"
            height="7"
            rx="3.5"
            class="fill-primary"
        />
        <circle cx="100" cy="212" r="12" fill="oklch(0 0 0 / 0.18)" />
        <circle cx="100" cy="212" r="9" fill={color} />
        <rect
            x="99"
            y="204"
            width="2"
            height="6"
            rx="1"
            fill="oklch(0 0 0 / 0.4)"
        />
        <rect
            x="50"
            y="20"
            width="100"
            height="222"
            rx="48"
            fill="url(#{uid}-shine)"
        />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="product-showcase"
    {...restProps}
    class={cn('group/product overflow-x-clip py-20 sm:py-28', className)}
>
    <div
        class="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if badge}
            <span
                class="mb-6 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground"
            >
                {badge}
            </span>
        {/if}
        <Heading as="h1" display class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-5 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button size="lg" href={primary.href} class="rounded-full">
                    {primary.label}
                </Button>
                {#if secondary}
                    <Button
                        size="lg"
                        href={secondary.href}
                        variant="ghost"
                        class="rounded-full"
                    >
                        {secondary.label}
                        <span aria-hidden="true">›</span>
                    </Button>
                {/if}
            {/if}
        </div>
        {#if rating}
            <p class="mt-5 text-muted-foreground">
                <span
                    aria-hidden="true"
                    class="tracking-widest text-foreground"
                >
                    ★★★★★
                </span>
                {rating}
            </p>
        {/if}
    </div>

    <div class="relative mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-x-0 -top-8 bottom-0 mask-[radial-gradient(closest-side,#000_55%,transparent)] bg-[repeating-radial-gradient(circle_at_50%_45%,transparent_0_5rem,color-mix(in_oklab,var(--foreground)_9%,transparent)_5rem_calc(5rem+1px))]"
        ></div>
        {#if watermark}
            <p
                aria-hidden="true"
                class="pointer-events-none absolute inset-x-0 top-[8%] text-center font-heading text-[clamp(6rem,22vw,18rem)] leading-none font-bold tracking-tight text-foreground/[0.06] select-none"
            >
                {watermark}
            </p>
        {/if}
        <Hotspots
            points={hotspots}
            label="{title} highlights"
            class="max-md:[--hotspots-ratio:1]"
        >
            {#each variants as variant, i (variant.name)}
                <div
                    class={cn(
                        'absolute inset-0 grid grid-rows-1 place-items-center opacity-0 motion-safe:transition-opacity motion-safe:duration-700',
                        showVariant[i],
                    )}
                >
                    {#if media}
                        <div
                            class="size-full [&_img]:size-full [&_img]:object-contain [&_picture]:contents"
                        >
                            {@render media(variant, i)}
                        </div>
                    {:else if variant.image}
                        <Picture
                            sizes="(min-width: 80rem) 69rem, 96vw"
                            src={variant.image}
                            alt="{title} in {variant.name}"
                            class="size-full object-contain"
                        />
                    {:else}
                        {@render speaker(variant.color)}
                    {/if}
                </div>
            {/each}
        </Hotspots>
    </div>

    {#if variants.length > 1 || price}
        <div
            class="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 px-4"
        >
            {#if variants.length > 1}
                <fieldset class="flex items-center gap-3">
                    <legend class="sr-only">Color</legend>
                    {#each variants as variant, i (variant.name)}
                        <label
                            class="relative grid size-9 cursor-pointer place-items-center rounded-full ring-offset-2 ring-offset-background has-checked:ring-2 has-checked:ring-primary has-focus-visible:ring-2 has-focus-visible:ring-ring"
                            style:background-color={variant.color}
                        >
                            <input
                                type="radio"
                                name="{uid}-variant"
                                value={variant.name}
                                data-variant={i}
                                checked={i === 0}
                                class="sr-only"
                            />
                            <span class="sr-only">{variant.name}</span>
                            <span
                                aria-hidden="true"
                                class="absolute inset-0 rounded-full ring-1 ring-foreground/15 ring-inset"
                            ></span>
                        </label>
                    {/each}
                </fieldset>
            {/if}
            {#if price}
                <p class="font-medium">{price}</p>
            {/if}
        </div>
    {/if}
</section>
