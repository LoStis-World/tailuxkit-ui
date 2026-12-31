<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosWallItem = {
        name: string;
        src?: PictureSource;
    };

    export type LogosWallProps<T extends LogosWallItem = LogosWallItem> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            title?: string;
            logos?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends LogosWallItem = LogosWallItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const shapes = [
        'M12 2 22 20H2z',
        'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z',
        'M3 3h8v8H3zM13 13h8v8h-8z',
        'M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z',
        'M4 4h16v4H4zM4 10h10v4H4zM4 16h16v4H4z',
        'M12 2c5 4 5 16 0 20-5-4-5-16 0-20z',
    ];

    let {
        ref = $bindable(null),
        title = 'Teams that plan their week with us',
        logos = [
            { name: 'Northwind' },
            { name: 'Halcyon' },
            { name: 'Ostra' },
            { name: 'Pinecast' },
            { name: 'Marlow' },
            { name: 'Kettle' },
            { name: 'Fjell' },
            { name: 'Lumen' },
        ] as T[],
        media,
        class: className,
        ...restProps
    }: LogosWallProps<T> = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-wall"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if title}
        <Heading as="h2" class="mb-10 text-center text-balance sm:mb-14">
            {title}
        </Heading>
    {/if}
    <ul
        role="list"
        style:--rows={Math.ceil(logos.length / 4)}
        style:--rows-small={Math.ceil(logos.length / 2)}
        class="view-track grid grid-cols-2 sm:grid-cols-4"
    >
        {#each logos as logo, i (logo.name)}
            <li
                data-tlxk="logos-wall-item"
                class="relative grid h-32 place-items-center px-4 text-foreground/75 transition-colors duration-500 before:absolute before:top-0 before:left-0 before:h-px before:w-[200%] before:origin-left before:bg-foreground/20 before:[--scale-from:0_1] before:view-steps before:[--scale-to:1] before:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] before:[--view-edge:cover] before:[--view-from:0.05] before:[--view-steps:view-scale] before:[--view-to:0.4] after:absolute after:top-0 after:left-0 after:h-[calc(var(--rows-small)*100%)] after:w-px after:origin-top after:bg-foreground/20 after:[--scale-from:1_0] after:view-steps after:[--scale-to:1] after:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] after:[--view-edge:cover] after:[--view-from:0.05] after:[--view-steps:view-scale] after:[--view-to:0.4] hover:text-foreground max-sm:first:before:hidden max-sm:even:before:hidden max-sm:not-nth-[2]:after:hidden sm:h-44 sm:before:w-[400%] sm:first:before:hidden sm:not-nth-[4n+1]:before:hidden sm:after:h-[calc(var(--rows)*100%)] sm:first:after:hidden sm:nth-[n+5]:after:hidden"
            >
                {#if media}
                    <div
                        class="flex h-8 sm:h-10 [&_img]:h-full [&_img]:w-auto [&_img]:max-w-36 [&_img]:object-contain [&_picture]:contents"
                    >
                        {@render media(logo, i)}
                    </div>
                {:else if logo.src}
                    <Picture
                        sizes="9rem"
                        src={logo.src}
                        alt={logo.name}
                        loading="lazy"
                        class="h-8 w-auto max-w-36 object-contain sm:h-10"
                    />
                {:else}
                    <span
                        class="inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight sm:text-2xl"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            class="size-6 fill-current sm:size-7"
                        >
                            <path
                                d={shapes[i % shapes.length]}
                                fill-rule="evenodd"
                            />
                        </svg>
                        {logo.name}
                    </span>
                {/if}
            </li>
        {/each}
    </ul>
</section>
