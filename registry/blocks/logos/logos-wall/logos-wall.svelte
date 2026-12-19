<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosWallItem = {
        name: string;
        src?: string;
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
        title = 'Trusted by teams at',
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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20', className)}
>
    {#if title}
        <Heading
            as="h2"
            class="mb-10 text-center text-base font-medium text-muted-foreground"
        >
            {title}
        </Heading>
    {/if}
    <ul
        role="list"
        class="grid grid-cols-2 gap-px overflow-clip rounded-[calc(var(--radius)*2)] border bg-border sm:grid-cols-4"
    >
        {#each logos as logo, i (logo.name)}
            <li class="grid h-28 place-items-center bg-background px-6 sm:h-32">
                {#if media}
                    <div
                        class="flex h-8 [&_img]:h-full [&_img]:w-auto [&_img]:max-w-36 [&_img]:object-contain [&_picture]:contents"
                    >
                        {@render media(logo, i)}
                    </div>
                {:else if logo.src}
                    <img
                        src={logo.src}
                        alt={logo.name}
                        loading="lazy"
                        class="h-8 w-auto max-w-36 object-contain"
                    />
                {:else}
                    <span
                        class="inline-flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-muted-foreground"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            class="size-6 fill-current"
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
