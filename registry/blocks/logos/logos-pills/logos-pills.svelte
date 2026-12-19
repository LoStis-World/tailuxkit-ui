<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosPillsLogo = { name: string; src?: string; href?: string };

    export type LogosPillsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        logos?: LogosPillsLogo[];
        more?: { label: string; href?: string };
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
        title = 'Teams that plan with us',
        logos = [
            { name: 'Halden' },
            { name: 'Quillsby' },
            { name: 'Ostra' },
            { name: 'Brightfold' },
            { name: 'Pinecast' },
            { name: 'Marlow' },
            { name: 'Kettle' },
            { name: 'Fjell' },
            { name: 'Lumen' },
            { name: 'Arbor & Co' },
        ],
        more = { label: '2,000 more', href: '#' },
        class: className,
        ...restProps
    }: LogosPillsProps = $props();
</script>

{#snippet content(logo: LogosPillsLogo, i: number)}
    <span
        aria-hidden="true"
        class="grid size-7 shrink-0 place-items-center overflow-clip rounded-full bg-foreground text-background"
    >
        {#if logo.src}
            <img src={logo.src} alt="" class="size-full object-cover" />
        {:else}
            <svg viewBox="0 0 24 24" class="size-3.5 fill-current">
                <path d={shapes[i % shapes.length]} fill-rule="evenodd" />
            </svg>
        {/if}
    </span>
    {logo.name}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="logos-pills"
    {...restProps}
    class={cn(
        'mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20',
        className,
    )}
>
    {#if title}
        <Heading
            as="h2"
            class="mb-8 text-base font-medium text-muted-foreground"
        >
            {title}
        </Heading>
    {/if}
    <ul role="list" class="flex flex-wrap justify-center gap-2.5">
        {#each logos as logo, i (logo.name)}
            <li data-tlxk="logos-pills-item">
                {#if logo.href}
                    <a
                        href={logo.href}
                        class="flex items-center gap-2.5 rounded-full border bg-card py-1.5 ps-1.5 pe-4 text-sm font-medium transition-colors hover:border-foreground/40"
                    >
                        {@render content(logo, i)}
                    </a>
                {:else}
                    <span
                        class="flex items-center gap-2.5 rounded-full border bg-card py-1.5 ps-1.5 pe-4 text-sm font-medium"
                    >
                        {@render content(logo, i)}
                    </span>
                {/if}
            </li>
        {/each}
        {#if more}
            <li>
                {#if more.href}
                    <a
                        href={more.href}
                        class="flex h-full items-center rounded-full border border-dashed px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                    >
                        + {more.label}
                    </a>
                {:else}
                    <span
                        class="flex h-full items-center rounded-full border border-dashed px-4 py-1.5 text-sm text-muted-foreground"
                    >
                        + {more.label}
                    </span>
                {/if}
            </li>
        {/if}
    </ul>
</section>
