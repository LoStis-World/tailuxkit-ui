<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Logo = {
        name: string;
        src?: PictureSource;
        href?: string;
    };

    export type LogosScatterProps<T extends Logo = Logo> = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script lang="ts" generics="T extends Logo = Logo">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultItems: Logo[] = [
        { name: 'Halden' },
        { name: 'Quillsby' },
        { name: 'Ostra' },
        { name: 'Brightfold' },
        { name: 'Pinecast' },
        { name: 'Marlow' },
        { name: 'Tidewell' },
        { name: 'Fernhill' },
        { name: 'Saltwick' },
        { name: 'Lumora' },
    ];

    const shapes = [
        'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
        'M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z',
        'M12 3 21.5 20h-19L12 3Z',
        'M4 4h7v16H4zM13 4h7v7h-7zM13 13h7v7h-7z',
        'M12 2c1.7 4.6 5.4 8.3 10 10-4.6 1.7-8.3 5.4-10 10-1.7-4.6-5.4-8.3-10-10 4.6-1.7 8.3-5.4 10-10Z',
        'M3 12a9 9 0 0 1 18 0h-6a3 3 0 0 0-6 0H3Zm0 2h18v6H3z',
    ];

    const spots = [
        [11, 12, -8],
        [33, 5, 6],
        [67, 7, -5],
        [89, 16, 9],
        [7, 50, 5],
        [93, 52, -7],
        [11, 87, -4],
        [35, 94, 7],
        [65, 92, -9],
        [89, 85, 4],
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Trusted by',
        title = 'Over 2,000 studios plan their week with us',
        description = 'From one-person workshops to agencies with three offices.',
        items = defaultItems as T[],
        media,
        class: className,
        ...restProps
    }: LogosScatterProps<T> = $props();
</script>

{#snippet mark(logo: T, index: number)}
    {#if media}
        <div
            class="flex h-7 [&_img]:h-full [&_img]:w-auto [&_img]:max-w-32 [&_img]:object-contain [&_picture]:contents"
        >
            {@render media(logo, index)}
        </div>
    {:else if logo.src}
        <Picture
            sizes="8rem"
            src={logo.src}
            alt={logo.name}
            class="h-7 w-auto max-w-32 object-contain"
        />
    {:else}
        <span
            class="inline-flex items-center gap-2 font-heading font-semibold tracking-tight whitespace-nowrap"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class="size-5 fill-current"
            >
                <path d={shapes[index % shapes.length]} fill-rule="evenodd" />
            </svg>
            {logo.name}
        </span>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="logos-scatter"
    {...restProps}
    class={cn(
        'relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:min-h-[44rem] lg:place-items-center',
        className,
    )}
>
    <div class="relative z-1 mx-auto max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        data-tlxk="logos-scatter-list"
        class="flex flex-wrap justify-center gap-3 lg:absolute lg:inset-x-6 lg:inset-y-16 lg:block"
    >
        {#each items.slice(0, spots.length) as logo, i (logo.name)}
            <li
                data-tlxk="logos-scatter-item"
                style="--x: {spots[i][0]}%; --y: {spots[i][1]}%; --r: {spots[
                    i
                ][2]}deg"
                class="group/logo relative flex rotate-(--r) rounded-[calc(var(--radius)*1.6)] border bg-card px-5 py-4 shadow-sm transition-[rotate,scale,box-shadow] duration-[calc(600ms*var(--motion-tempo,1))] ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-1 hover:scale-110 hover:rotate-0 hover:shadow-md has-focus-visible:z-1 has-focus-visible:rotate-0 lg:absolute lg:top-(--y) lg:left-(--x) lg:-translate-1/2 motion-reduce:transition-none"
            >
                {#if logo.href}
                    <a
                        href={logo.href}
                        class="rounded-md outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {@render mark(logo, i)}
                    </a>
                {:else}
                    {@render mark(logo, i)}
                {/if}
            </li>
        {/each}
    </ul>
</section>
