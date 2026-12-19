<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosTiersLogo = { name: string; src?: string };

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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20', className)}
>
    {#if title}
        <Heading as="h2" class="mb-8 text-2xl font-semibold tracking-tight">
            {title}
        </Heading>
    {/if}
    {#each groups as group, g (group.label)}
        <div
            data-tlxk="logos-tiers-group"
            class="grid gap-4 border-t py-6 md:grid-cols-[12rem_1fr] md:items-center md:gap-8"
        >
            <Heading
                as="h3"
                class="mb-0 text-xs font-normal tracking-wide text-muted-foreground uppercase"
            >
                {group.label}
            </Heading>
            <ul
                role="list"
                class="flex flex-wrap items-center gap-x-10 gap-y-4"
            >
                {#each group.logos as logo, i (logo.name)}
                    <li>
                        {#if logo.src}
                            <img
                                src={logo.src}
                                alt={logo.name}
                                loading="lazy"
                                class="h-7 w-auto max-w-36 object-contain"
                            />
                        {:else}
                            <span
                                class="inline-flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-muted-foreground"
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    class="size-5 fill-current"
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
