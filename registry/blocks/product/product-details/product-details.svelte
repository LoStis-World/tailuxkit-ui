<script lang="ts" module>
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
        image?: string;
        alt?: string;
        link?: { label: string; href: string } | null;
        note?: string;
        sections?: ProductDetailsSection[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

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
        'mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 lg:gap-16',
        className,
    )}
>
    <div
        class="aspect-4/5 overflow-clip rounded-[calc(var(--radius)*3)] bg-foreground/10 md:sticky md:top-24 md:self-start"
    >
        {#if image}
            <img src={image} {alt} class="size-full object-cover" />
        {/if}
    </div>
    <div>
        <p class="text-sm text-muted-foreground">{category}</p>
        <Heading as="h2" class="mt-2 mb-0">{name}</Heading>
        <p class="font-heading mt-3 text-2xl font-medium tabular-nums">
            {price}
        </p>
        <p class="mt-6 text-lg text-pretty text-muted-foreground">
            {description}
        </p>
        {#if link}
            <a
                href={link.href}
                class="mt-8 block rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
            </a>
        {/if}
        {#if note}
            <p class="mt-3 text-center text-sm text-muted-foreground">{note}</p>
        {/if}
        <div class="mt-10 border-t">
            {#each sections as section, i (section.title)}
                <details
                    name="{uid}-details"
                    open={i === 0}
                    data-tlxk="product-details-section"
                    class="group border-b [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(200ms*var(--motion-tempo,1))] open:details-content:h-auto open:details-content:duration-[calc(300ms*var(--motion-tempo,1))] motion-reduce:details-content:transition-none"
                >
                    <summary
                        class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                    >
                        {section.title}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            class="size-4 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </summary>
                    <p class="pb-5 text-pretty text-muted-foreground">
                        {section.content}
                    </p>
                </details>
            {/each}
        </div>
    </div>
</section>
