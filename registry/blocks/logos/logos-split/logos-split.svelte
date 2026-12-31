<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosSplitLogo = { name: string; src?: PictureSource };

    export type LogosSplitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        link?: { label: string; href: string };
        logos?: LogosSplitLogo[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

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
        eyebrow = 'Customers',
        title = 'Two thousand teams plan their week here',
        description = 'From four-person studios to hospital wards, teams move their shared calendar over in an afternoon and stay.',
        link = { label: 'Read their stories', href: '#' },
        logos = [
            { name: 'Halden' },
            { name: 'Quillsby' },
            { name: 'Ostra' },
            { name: 'Brightfold' },
            { name: 'Pinecast' },
            { name: 'Marlow' },
        ],
        class: className,
        ...restProps
    }: LogosSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-split"
    {...restProps}
    class={cn(
        'view-track mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if link}
            <a
                href={link.href}
                class="group/link mt-8 inline-flex items-center gap-2 rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        {/if}
    </div>

    <ul role="list" class="grid grid-cols-2 gap-3 pb-12 sm:gap-4 sm:pb-16">
        {#each logos as logo, i (logo.name)}
            <li
                data-tlxk="logos-split-logo"
                class="grid h-36 place-items-center rounded-[calc(var(--radius)*2.5)] bg-muted px-4 view-steps [--move-from:0_3rem] [--move-to:0_0] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.08] [--view-steps:view-move] [--view-to:0.46] even:translate-y-12 even:[--move-from:0_0] even:[--move-to:0_3rem] sm:h-44 sm:[--move-from:0_4rem] sm:even:translate-y-16 sm:even:[--move-from:0_0] sm:even:[--move-to:0_4rem]"
            >
                {#if logo.src}
                    <Picture
                        sizes="12rem"
                        src={logo.src}
                        alt={logo.name}
                        loading="lazy"
                        class="h-9 w-auto max-w-[80%] object-contain"
                    />
                {:else}
                    <span
                        class="grid justify-items-center gap-3 font-heading font-semibold tracking-tight"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            class="size-10 fill-current sm:size-12"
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
