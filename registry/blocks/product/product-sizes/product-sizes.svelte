<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductSize = {
        value: string;
        label: string;
        price: string;
        scale?: number;
        specs: { label: string; value: string }[];
    };

    export type ProductSizesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        sizes?: ProductSize[];
        media?: Snippet<[item: ProductSize, index: number]>;
        legend?: string;
        name?: string;
        action?: string;
        submitLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, buttonVariants } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Arc table lamp',
        title = 'Three sizes, one shape',
        description = 'Every size takes the same bulb. Pick by where it stands, not by how bright it is.',
        sizes = [
            {
                value: 'small',
                label: 'Small',
                price: '€149',
                scale: 0.72,
                specs: [
                    { label: 'Height', value: '38 cm' },
                    { label: 'Shade', value: '22 cm across' },
                    { label: 'Fits', value: 'Bedside tables' },
                ],
            },
            {
                value: 'medium',
                label: 'Medium',
                price: '€189',
                scale: 0.86,
                specs: [
                    { label: 'Height', value: '48 cm' },
                    { label: 'Shade', value: '30 cm across' },
                    { label: 'Fits', value: 'Desks and sideboards' },
                ],
            },
            {
                value: 'large',
                label: 'Large',
                price: '€239',
                scale: 1,
                specs: [
                    { label: 'Height', value: '62 cm' },
                    { label: 'Shade', value: '40 cm across' },
                    { label: 'Fits', value: 'Floors beside a chair' },
                ],
            },
        ],
        media,
        legend = 'Size',
        name = 'size',
        action = '#',
        submitLabel = 'Add to cart',
        class: className,
        ...restProps
    }: ProductSizesProps = $props();

    const uid = $props.id();

    const shown = [
        'group-has-[[data-option="0"]:checked]/sizes:flex',
        'group-has-[[data-option="1"]:checked]/sizes:flex',
        'group-has-[[data-option="2"]:checked]/sizes:flex',
        'group-has-[[data-option="3"]:checked]/sizes:flex',
    ];
    const visible = $derived(sizes.slice(0, shown.length));
    const initial = $derived(Math.floor((visible.length - 1) / 2));
</script>

<section
    bind:this={ref}
    data-tlxk="product-sizes"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <form
        {action}
        method="post"
        class="group/sizes grid items-center gap-10 md:grid-cols-2 md:gap-16"
    >
        <div
            data-tlxk="product-sizes-stage"
            aria-hidden="true"
            class="grid min-h-0 aspect-square place-items-end justify-items-center overflow-clip rounded-[calc(var(--radius)*2.5)] bg-muted pb-[14%]"
        >
            {#each visible as size, i (size.value)}
                <div
                    class={cn(
                        'hidden origin-bottom flex-col items-center col-start-1 row-start-1 starting:opacity-0 starting:scale-85 transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                        shown[i],
                    )}
                    style:scale={size.scale ?? 1}
                >
                    {#if media}
                        {@render media(size, i)}
                    {:else}
                        <span
                            class="h-24 w-48 rounded-t-full bg-foreground/80 [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]"
                        ></span>
                        <span class="h-48 w-2 bg-foreground/60"></span>
                        <span class="h-3 w-28 rounded-full bg-foreground/70"
                        ></span>
                    {/if}
                </div>
            {/each}
        </div>

        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}

            <fieldset class="mt-8">
                <legend class="mb-3 font-medium">{legend}</legend>
                <div class="flex flex-wrap gap-2">
                    {#each visible as size, i (size.value)}
                        <input
                            type="radio"
                            id="{uid}-{size.value}"
                            {name}
                            value={size.value}
                            data-option={i}
                            checked={i === initial}
                            class="sr-only"
                        />
                        <label
                            for="{uid}-{size.value}"
                            class={cn(
                                buttonVariants({
                                    variant: 'secondary',
                                    size: 'lg',
                                }),
                                'cursor-pointer bg-muted hover:bg-foreground/12 [:checked+&]:bg-foreground [:checked+&]:text-background [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50',
                            )}
                        >
                            {size.label}
                        </label>
                    {/each}
                </div>
            </fieldset>

            {#each visible as size, i (size.value)}
                <div
                    data-tlxk="product-sizes-panel"
                    class={cn(
                        'mt-8 hidden flex-col gap-8 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0',
                        shown[i],
                    )}
                >
                    <dl class="divide-y border-y">
                        {#each size.specs as spec (spec.label)}
                            <div class="flex justify-between gap-4 py-3.5">
                                <dt class="text-muted-foreground">
                                    {spec.label}
                                </dt>
                                <dd class="text-right font-medium">
                                    {spec.value}
                                </dd>
                            </div>
                        {/each}
                    </dl>
                    <p class="font-heading text-3xl font-semibold tabular-nums">
                        {size.price}
                    </p>
                </div>
            {/each}

            <Button size="lg" type="submit" class="mt-7">
                {submitLabel}
            </Button>
        </div>
    </form>
</section>
