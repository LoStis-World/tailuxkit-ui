<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosCasesItem = {
        name: string;
        src?: string;
        value: string;
        result: string;
        href: string;
    };

    export type LogosCasesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        linkLabel?: string;
        items?: LogosCasesItem[];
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
        eyebrow = 'Customer stories',
        title = 'What changed after the switch',
        linkLabel = 'Read the story',
        items = [
            {
                name: 'Halden',
                value: '6 h',
                result: 'saved on the rota every week',
                href: '#',
            },
            {
                name: 'Brightfold',
                value: '−41%',
                result: 'fewer double-booked rooms',
                href: '#',
            },
            {
                name: 'Pinecast',
                value: '3 days',
                result: 'from sign-up to the whole studio on board',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: LogosCasesProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-cases"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ul role="list" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each items as item, i (item.name)}
            <li
                data-tlxk="logos-cases-item"
                class="group relative flex flex-col rounded-[calc(var(--radius)*2)] border bg-card p-6 transition-colors hover:border-foreground/30 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
            >
                {#if item.src}
                    <img
                        src={item.src}
                        alt={item.name}
                        loading="lazy"
                        class="h-6 w-auto max-w-32 self-start object-contain"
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
                                d={shapes[i % shapes.length]}
                                fill-rule="evenodd"
                            />
                        </svg>
                        {item.name}
                    </span>
                {/if}
                <p
                    class="font-heading mt-12 text-5xl font-semibold tracking-tight tabular-nums"
                >
                    {item.value}
                </p>
                <p class="mt-2 text-pretty text-muted-foreground">
                    {item.result}
                </p>
                <a
                    href={item.href}
                    class="mt-8 inline-flex items-center gap-2 text-sm font-medium outline-none after:absolute after:inset-0"
                >
                    {linkLabel}<span class="sr-only">: {item.name}</span>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-4 transition-transform group-hover:translate-x-0.5"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </a>
            </li>
        {/each}
    </ul>
</section>
