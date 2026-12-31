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

    export type LogosGridProps<T extends Logo = Logo> = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script lang="ts" generics="T extends Logo = Logo">
    import { Picture } from '@/components/picture';
    import { cn } from '@/lib/utils.js';

    const defaultItems: Logo[] = [
        { name: 'Halden' },
        { name: 'Quillsby' },
        { name: 'Ostra' },
        { name: 'Brightfold' },
        { name: 'Pinecast' },
        { name: 'Marlow' },
    ];

    const shapes = [
        'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
        'M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z',
        'M12 3 21.5 20h-19L12 3Z',
        'M4 4h7v16H4zM13 4h7v7h-7zM13 13h7v7h-7z',
        'M12 2c1.7 4.6 5.4 8.3 10 10-4.6 1.7-8.3 5.4-10 10-1.7-4.6-5.4-8.3-10-10 4.6-1.7 8.3-5.4 10-10Z',
        'M3 12a9 9 0 0 1 18 0h-6a3 3 0 0 0-6 0H3Zm0 2h18v6H3z',
    ];

    let {
        ref = $bindable(null),
        title = 'Used by studios and freelancers at',
        items = defaultItems as T[],
        media,
        class: className,
        ...restProps
    }: LogosGridProps<T> = $props();
</script>

{#snippet mark(logo: T, index: number)}
    {#if media}
        <div
            class="flex h-8 sm:h-9 [&_img]:h-full [&_img]:w-auto [&_img]:max-w-40 [&_img]:object-contain [&_picture]:contents"
        >
            {@render media(logo, index)}
        </div>
    {:else if logo.src}
        <Picture
            sizes="10rem"
            src={logo.src}
            alt={logo.name}
            class="h-8 w-auto max-w-40 object-contain sm:h-9"
        />
    {:else}
        <span
            class="inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight whitespace-nowrap sm:text-2xl"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class="size-6 fill-current sm:size-7"
            >
                <path d={shapes[index % shapes.length]} fill-rule="evenodd" />
            </svg>
            {logo.name}
        </span>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="logos-grid"
    {...restProps}
    class={cn(
        'view-track mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    {#if title}
        <p
            class="flex items-center gap-4 text-center text-balance text-muted-foreground sm:gap-8 before:h-px before:flex-1 before:origin-right before:bg-foreground/20 before:view-steps before:[--scale-from:0_1] before:[--scale-to:1] before:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] before:[--view-edge:cover] before:[--view-from:0.05] before:[--view-steps:view-scale] before:[--view-to:0.42] after:h-px after:flex-1 after:origin-left after:bg-foreground/20 after:view-steps after:[--scale-from:0_1] after:[--scale-to:1] after:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] after:[--view-edge:cover] after:[--view-from:0.05] after:[--view-steps:view-scale] after:[--view-to:0.42]"
        >
            {title}
        </p>
    {/if}

    <ul
        class="mt-12 grid grid-cols-2 place-items-center gap-x-8 gap-y-10 sm:mt-16 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-16 sm:gap-y-12 [&:has(li:hover)>li:not(:hover)]:opacity-35"
    >
        {#each items as logo, i (logo.name)}
            <li
                class="flex transition-opacity duration-500 motion-reduce:transition-none"
            >
                {#if logo.href}
                    <a
                        href={logo.href}
                        class="rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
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
