<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosTiersLogo = { name: string; src?: PictureSource };

    export type LogosTiersGroup = { label: string; logos: LogosTiersLogo[] };

    export type LogosTiersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        groups?: LogosTiersGroup[];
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
        title = 'In good company',
        groups = [
            {
                label: 'Used by',
                logos: [
                    { name: 'Halden' },
                    { name: 'Quillsby' },
                    { name: 'Ostra' },
                    { name: 'Brightfold' },
                ],
            },
            {
                label: 'Works with',
                logos: [
                    { name: 'Pinecast' },
                    { name: 'Marlow' },
                    { name: 'Kettle' },
                ],
            },
            {
                label: 'Backed by',
                logos: [{ name: 'Fjell' }, { name: 'Lumen' }],
            },
        ],
        class: className,
        ...restProps
    }: LogosTiersProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-tiers"
    {...restProps}
    class={cn(
        'view-track mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    {#if title}
        <Heading display as="h2" class="mb-12 text-balance sm:mb-20">
            {title}
        </Heading>
    {/if}
    {#each groups as group, g (group.label)}
        <div
            data-tlxk="logos-tiers-group"
            data-tier={Math.min(g, 2)}
            style:--view-from={0.05 + (g / groups.length) * 0.12}
            style:--view-to={0.34 + (g / groups.length) * 0.12}
            class="group/tier relative grid gap-6 py-10 before:absolute before:inset-x-0 before:top-0 before:h-px before:origin-left before:bg-foreground/20 before:view-steps before:[--scale-from:0_1] before:[--scale-to:1] before:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] before:[--view-edge:cover] before:[--view-steps:view-scale] data-[tier=0]:py-12 data-[tier=2]:py-8 md:grid-cols-[14rem_1fr] md:items-center md:gap-8 sm:data-[tier=0]:py-16"
        >
            <Heading
                as="h3"
                class="mb-0 text-base font-normal tracking-normal text-muted-foreground"
            >
                {group.label}
            </Heading>
            <ul
                role="list"
                class="flex flex-wrap items-center gap-x-10 gap-y-5 group-data-[tier=0]/tier:gap-x-14 group-data-[tier=0]/tier:gap-y-8"
            >
                {#each group.logos as logo, i (logo.name)}
                    <li>
                        {#if logo.src}
                            <Picture
                                sizes="16rem"
                                src={logo.src}
                                alt={logo.name}
                                loading="lazy"
                                class="h-8 w-auto max-w-64 object-contain group-data-[tier=0]/tier:h-10 group-data-[tier=2]/tier:h-6 sm:group-data-[tier=0]/tier:h-12"
                            />
                        {:else}
                            <span
                                class="inline-flex items-center gap-[0.4em] font-heading text-xl font-semibold tracking-tight group-data-[tier=0]/tier:text-3xl group-data-[tier=2]/tier:text-base sm:group-data-[tier=0]/tier:text-4xl"
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    class="size-[1.1em] fill-current"
                                >
                                    <path
                                        d={shapes[(g * 3 + i) % shapes.length]}
                                        fill-rule="evenodd"
                                    />
                                </svg>
                                {logo.name}
                            </span>
                        {/if}
                    </li>
                {/each}
            </ul>
        </div>
    {/each}
</section>
