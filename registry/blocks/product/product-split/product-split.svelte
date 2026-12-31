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

    export type ProductSpec = { label: string; value: string };

    export type ProductSplitProps<T extends ProductVariant = ProductVariant> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            specs?: ProductSpec[];
            price?: string;
            primary?: ProductLink;
            secondary?: ProductLink | null;
            hotspots?: Hotspot[];
            variants?: T[];
            media?: Snippet<[item: T, index: number]>;
            reverse?: boolean;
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
        { name: 'Graphite', color: '#3b3d42' },
        { name: 'Sand', color: '#d9cbb4' },
        { name: 'Moss', color: '#5f7458' },
    ];

    const defaultHotspots: Hotspot[] = [
        { x: 50, y: 25, label: 'Light ring', side: 'right' },
        { x: 56, y: 52, label: 'Recycled fabric', side: 'left' },
        { x: 50, y: 77, label: 'Volume dial', side: 'right' },
    ];

    const defaultSpecs: ProductSpec[] = [
        { label: 'Battery', value: '14 hours' },
        { label: 'Weight', value: '780 g' },
        { label: 'Connection', value: 'Bluetooth 5.3, Wi-Fi' },
        { label: 'Water', value: 'Splash proof' },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Portable speaker',
        title = 'Sound that follows you outside',
        description = 'Take it from the kitchen to the balcony. It finds the Wi-Fi again when you come back in.',
        specs = defaultSpecs,
        price = '€189',
        primary = { label: 'Add to cart', href: '#' },
        secondary = { label: 'Compare models', href: '#' },
        hotspots = defaultHotspots,
        variants = defaultVariants as T[],
        reverse = false,
        actions,
        media,
        class: className,
        ...restProps
    }: ProductSplitProps<T> = $props();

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
    data-tlxk="product-split"
    {...restProps}
    class={cn(
        'group/product mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2',
        className,
    )}
>
    <div class={cn(reverse && 'lg:order-2')}>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        {#if specs.length > 0}
            <dl class="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6">
                {#each specs as spec (spec.label)}
                    <div>
                        <dt class="text-muted-foreground">
                            {spec.label}
                        </dt>
                        <dd class="mt-0.5 leading-snug font-medium">
                            {spec.value}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}

        {#if variants.length > 1}
            <fieldset class="mt-8 flex items-center gap-3">
                <legend class="mb-3 text-muted-foreground"> Color </legend>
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

        <div class="mt-8 flex flex-wrap items-center gap-4">
            {#if price}
                <p class="font-heading text-3xl font-semibold">{price}</p>
            {/if}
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
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div
        class={cn(
            'relative rounded-[calc(var(--radius)*2.5)] bg-muted p-4 sm:p-6',
            reverse && 'lg:order-1',
        )}
    >
        <Hotspots points={hotspots} ratio="1 / 1" label="{title} highlights">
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
                            sizes="(min-width: 80rem) 30rem, (min-width: 64rem) 41vw, 88vw"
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
</section>
