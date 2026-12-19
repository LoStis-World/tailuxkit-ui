<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosSplitLogo = { name: string; src?: string };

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
        'mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if link}
            <a
                href={link.href}
                class="mt-6 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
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
                    class="size-4"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        {/if}
    </div>

    <ul role="list" class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {#each logos as logo, i (logo.name)}
            <li
                data-tlxk="logos-split-logo"
                class="grid h-24 place-items-center rounded-[calc(var(--radius)*1.5)] bg-muted/60 px-4 sm:h-28"
            >
                {#if logo.src}
                    <img
                        src={logo.src}
                        alt={logo.name}
                        loading="lazy"
                        class="h-7 w-auto max-w-32 object-contain"
                    />
                {:else}
                    <span
                        class="inline-flex items-center gap-2 font-heading text-base font-semibold tracking-tight text-muted-foreground sm:text-lg"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            class="size-5 fill-current"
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
