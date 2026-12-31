<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductDetailsSection = { title: string; content: string };

    export type ProductDetailsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        category?: string;
        name?: string;
        price?: string;
        description?: string;
        image?: PictureSource;
        alt?: string;
        link?: { label: string; href: string } | null;
        note?: string;
        sections?: ProductDetailsSection[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        category = 'Table lamps',
        name = 'Halde Table Lamp',
        price = '€189',
        description = 'A hand-turned oak base under a pleated linen shade. Touch the base to step through three levels of warm light.',
        image,
        alt = '',
        link = { label: 'Add to cart', href: '#' },
        note = 'Ships in 2 to 4 days. Free returns for 30 days.',
        sections = [
            {
                title: 'Materials',
                content:
                    'Solid oak base, oiled by hand. Shade in washed linen over a steel frame. Braided textile cable, 2 m.',
            },
            {
                title: 'Size and light',
                content:
                    'Height 42 cm, shade 30 cm across. Takes an E27 bulb up to 8 W LED; a 2700 K bulb is included.',
            },
            {
                title: 'Shipping and returns',
                content:
                    'Packed in recycled cardboard without plastic. If it does not suit the room, send it back within 30 days.',
            },
            {
                title: 'Care',
                content:
                    'Dust the shade with a soft brush. Wipe the base with a dry cloth and oil it once a year.',
            },
        ],
        class: className,
        ...restProps
    }: ProductDetailsProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="product-details"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 md:grid-cols-2 lg:gap-16',
        className,
    )}
>
    <div
        class="min-h-0 aspect-4/5 overflow-clip rounded-[calc(var(--radius)*2.5)] bg-foreground/10 md:sticky md:top-24 md:self-start"
    >
        {#if image}
            <Picture
                box={4 / 5}
                sizes={(zoom) =>
                    `(min-width: 80rem) ${zoom * 32.5}rem, (min-width: 48rem) ${zoom * 45}vw, ${zoom * 92}vw`}
                src={image}
                {alt}
                class="size-full object-cover"
            />
        {/if}
    </div>
    <div>
        <p class="text-muted-foreground">{category}</p>
        <Heading as="h2" class="mt-2 mb-0">{name}</Heading>
        <p class="font-heading mt-4 text-3xl font-medium tabular-nums">
            {price}
        </p>
        <p class="mt-6 text-pretty text-muted-foreground">
            {description}
        </p>
        {#if link}
            <Button
                size="lg"
                href={link.href}
                class="mt-8 bg-primary text-primary-foreground hover:bg-primary/85"
            >
                {link.label}
            </Button>
        {/if}
        {#if note}
            <p class="mt-4 text-center text-muted-foreground">{note}</p>
        {/if}
        <div class="mt-10 border-t">
            {#each sections as section, i (section.title)}
                <details
                    name="{uid}-details"
                    open={i === 0}
                    data-tlxk="product-details-section"
                    class="group border-b [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(400ms*var(--motion-tempo,1))] details-content:ease-[cubic-bezier(0.22,1,0.36,1)] open:details-content:h-auto open:details-content:duration-[calc(600ms*var(--motion-tempo,1))] motion-reduce:details-content:transition-none"
                >
                    <summary
                        class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 leading-snug font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                    >
                        {section.title}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            class="size-5 shrink-0 transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 motion-reduce:transition-none"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </summary>
                    <p class="pb-6 text-pretty text-muted-foreground">
                        {section.content}
                    </p>
                </details>
            {/each}
        </div>
    </div>
</section>
