<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Logo = {
        name: string;
        src?: PictureSource;
    };

    export type LogosMarqueeProps<T extends Logo = Logo> = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
        duration?: string;
        pauseLabel?: string;
    };
</script>

<script lang="ts" generics="T extends Logo = Logo">
    import { cn } from '@/lib/utils.js';
    import { Marquee } from '@/components/marquee';
    import { Picture } from '@/components/picture';

    const defaultItems: Logo[] = [
        { name: 'Halden' },
        { name: 'Quillsby' },
        { name: 'Ostra' },
        { name: 'Brightfold' },
        { name: 'Pinecast' },
        { name: 'Marlow' },
        { name: 'Tidewell' },
        { name: 'Corvo' },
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
        duration = '40s',
        pauseLabel = 'Pause motion',
        media,
        class: className,
        ...restProps
    }: LogosMarqueeProps<T> = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-marquee"
    {...restProps}
    class={cn('group/logos w-full overflow-x-clip py-16 sm:py-24', className)}
>
    <div class="flex items-center justify-center gap-3 px-4">
        {#if title}
            <p class="text-balance text-muted-foreground">{title}</p>
        {/if}
        <label
            class="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border text-muted-foreground transition-colors hover:text-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 motion-reduce:hidden"
        >
            <input type="checkbox" class="sr-only" data-logos-pause />
            <span class="sr-only">{pauseLabel}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="size-3 fill-current group-has-[[data-logos-pause]:checked]/logos:hidden"
            >
                <rect x="3.5" y="3" width="3" height="10" rx="0.75" />
                <rect x="9.5" y="3" width="3" height="10" rx="0.75" />
            </svg>
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="hidden size-3 fill-current group-has-[[data-logos-pause]:checked]/logos:block"
            >
                <path
                    d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"
                />
            </svg>
        </label>
    </div>

    <Marquee
        {duration}
        gap="5rem"
        class="mt-10 py-2 mask-[linear-gradient(to_right,transparent,rgb(0_0_0/0.3)_12%,rgb(0_0_0/0.3)_24%,#000_42%,#000_58%,rgb(0_0_0/0.3)_76%,rgb(0_0_0/0.3)_88%,transparent)] sm:mt-14 motion-reduce:mask-none motion-reduce:overflow-x-auto group-has-[[data-logos-pause]:checked]/logos:*:paused"
    >
        {#each items as logo, i (logo.name)}
            {#if media}
                <div
                    class="flex h-9 shrink-0 sm:h-11 [&_img]:h-full [&_img]:w-auto [&_img]:max-w-52 [&_img]:object-contain [&_picture]:contents"
                >
                    {@render media(logo, i)}
                </div>
            {:else if logo.src}
                <Picture
                    sizes="13rem"
                    src={logo.src}
                    alt={logo.name}
                    class="h-9 w-auto max-w-52 shrink-0 object-contain sm:h-11"
                />
            {:else}
                <span
                    class="inline-flex shrink-0 items-center gap-3 font-heading text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-4xl"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        class="size-7 fill-current sm:size-10"
                    >
                        <path
                            d={shapes[i % shapes.length]}
                            fill-rule="evenodd"
                        />
                    </svg>
                    {logo.name}
                </span>
            {/if}
        {/each}
    </Marquee>
</section>
