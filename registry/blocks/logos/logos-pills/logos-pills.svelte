<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosPillsLogo = {
        name: string;
        src?: PictureSource;
        href?: string;
    };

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
        class="grid size-9 shrink-0 place-items-center overflow-clip rounded-full bg-foreground text-background"
    >
        {#if logo.src}
            <Picture
                sizes="3rem"
                src={logo.src}
                alt=""
                class="size-full object-cover"
            />
        {:else}
            <svg viewBox="0 0 24 24" class="size-4.5 fill-current">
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
        'view-track mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-28',
        className,
    )}
>
    {#if title}
        <Heading display as="h2" class="mb-10 text-balance sm:mb-14">
            {title}
        </Heading>
    {/if}
    <ul role="list" class="flex flex-wrap justify-center gap-3">
        {#each logos as logo, i (logo.name)}
            <li
                data-tlxk="logos-pills-item"
                style:--view-from={0.08 + (i / logos.length) * 0.14}
                style:--view-to={0.3 + (i / logos.length) * 0.14}
                class="view-steps [--clip-from:inset(0_calc(100%-3.25rem)_0_0_round_99px)] [--clip-to:inset(-4px_-4px_-4px_-4px_round_99px)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-clip]"
            >
                {#if logo.href}
                    <a
                        href={logo.href}
                        class="flex items-center gap-3 rounded-full border bg-card py-2 ps-2 pe-5 font-medium transition-colors duration-300 outline-none hover:border-foreground/40 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {@render content(logo, i)}
                    </a>
                {:else}
                    <span
                        class="flex items-center gap-3 rounded-full border bg-card py-2 ps-2 pe-5 font-medium"
                    >
                        {@render content(logo, i)}
                    </span>
                {/if}
            </li>
        {/each}
        {#if more}
            <li
                class="view-steps [--clip-from:inset(0_calc(100%-3.25rem)_0_0_round_99px)] [--clip-to:inset(-4px_-4px_-4px_-4px_round_99px)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-clip] [--view-from:0.24] [--view-to:0.46]"
            >
                {#if more.href}
                    <a
                        href={more.href}
                        class="flex h-full min-h-13 items-center rounded-full bg-foreground px-6 font-medium text-background transition-opacity duration-300 outline-none hover:opacity-85 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        + {more.label}
                    </a>
                {:else}
                    <span
                        class="flex h-full min-h-13 items-center rounded-full bg-foreground px-6 font-medium text-background"
                    >
                        + {more.label}
                    </span>
                {/if}
            </li>
        {/if}
    </ul>
</section>
