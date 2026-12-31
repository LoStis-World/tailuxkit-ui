<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ExpandingSelectorItem = {
        title: string;
        description?: string;
        image?: PictureSource;
    };

    export type ExpandingSelectorProps<
        T extends ExpandingSelectorItem = ExpandingSelectorItem,
    > = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        items: T[];
        value?: number;
        label: string;
        name?: string;
        orientation?: 'horizontal' | 'vertical';
        media?: Snippet<[T, number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends ExpandingSelectorItem = ExpandingSelectorItem"
>
    import { cn } from '@/lib/utils.js';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        items,
        value = $bindable(0),
        label,
        name,
        orientation = 'horizontal',
        media,
        class: className,
        ...restProps
    }: ExpandingSelectorProps<T> = $props();

    const uid = $props.id();

    const shades = [
        'bg-[oklch(0.3_0_0)]',
        'bg-[oklch(0.36_0_0)]',
        'bg-[oklch(0.26_0_0)]',
        'bg-[oklch(0.33_0_0)]',
        'bg-[oklch(0.28_0_0)]',
    ];
</script>

<div
    bind:this={ref}
    role="radiogroup"
    aria-label={label}
    data-tlxk="expanding-selector"
    data-orientation={orientation}
    style:--count={items.length}
    {...restProps}
    class={cn(
        'group/selector @container/selector flex h-144 min-w-0 flex-col gap-2 sm:h-112 sm:data-[orientation=vertical]:h-144 sm:data-[orientation=horizontal]:flex-row',
        className,
    )}
>
    {#each items as item, i (i)}
        <label
            data-tlxk="expanding-selector-item"
            class="relative isolate flex min-h-14 after:absolute after:inset-0 after:-z-10 after:bg-linear-to-t after:from-black/70 after:via-black/10 after:to-transparent basis-0 cursor-pointer overflow-clip rounded-[calc(var(--radius)*1.5)] text-white [--open:0] grow-[calc(1+4*var(--open))] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] has-checked:[--open:1] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/60 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background sm:group-data-[orientation=horizontal]/selector:min-h-0 sm:group-data-[orientation=horizontal]/selector:min-w-14 motion-reduce:transition-none"
        >
            <input
                type="radio"
                name={name ?? uid}
                value={i}
                bind:group={value}
                class="sr-only"
            />
            <span
                aria-hidden="true"
                class={cn(
                    'absolute inset-0 -z-10 [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover',
                    !media && !item.image && shades[i % shades.length],
                )}
            >
                {#if media}
                    {@render media(item, i)}
                {:else if item.image}
                    <Picture src={item.image} alt="" loading="lazy" />
                {/if}
            </span>
            <span class="mt-auto flex min-w-0 flex-col gap-1 p-4 sm:p-5">
                <span
                    class="truncate font-medium whitespace-nowrap transition-opacity duration-[calc(150ms+350ms*var(--open))] delay-[calc(200ms*var(--open))] sm:text-lg sm:group-data-[orientation=horizontal]/selector:opacity-(--open) motion-reduce:transition-none"
                >
                    {item.title}
                </span>
                {#if item.description}
                    <span
                        class="line-clamp-2 max-w-sm text-sm text-white/80 opacity-(--open) transition-opacity duration-[calc(150ms+350ms*var(--open))] delay-[calc(200ms*var(--open))] motion-reduce:transition-none sm:group-data-[orientation=horizontal]/selector:w-[calc((100cqw-0.5rem*(var(--count)-1))*5/(4+var(--count))-2.5rem)]"
                    >
                        {item.description}
                    </span>
                {/if}
            </span>
        </label>
    {/each}
</div>
