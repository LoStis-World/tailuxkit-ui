<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosCasesItem = {
        name: string;
        src?: PictureSource;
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
                value: '41%',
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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-4xl sm:mb-16">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
    </div>
    <ul
        role="list"
        class="grid divide-y divide-foreground/20 border-y border-foreground/20 lg:auto-cols-fr lg:grid-flow-col lg:divide-x lg:divide-y-0"
    >
        {#each items as item, i (item.name)}
            <li
                data-tlxk="logos-cases-item"
                class="group relative isolate flex min-h-80 flex-col p-6 before:absolute before:inset-0 before:-z-1 before:origin-bottom before:scale-y-0 before:bg-foreground before:transition-transform before:duration-600 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-y-100 has-focus-visible:before:scale-y-100 motion-reduce:before:transition-none sm:p-8 lg:min-h-[28rem]"
            >
                {#if item.src}
                    <Picture
                        sizes="9rem"
                        src={item.src}
                        alt={item.name}
                        loading="lazy"
                        class="h-7 w-auto max-w-36 self-start object-contain"
                    />
                {:else}
                    <span
                        class="inline-flex items-center gap-2 font-heading font-semibold tracking-tight transition-colors duration-150 delay-0 group-hover:text-background group-hover:delay-200 group-has-focus-visible:text-background group-has-focus-visible:delay-150 motion-reduce:transition-none"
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
                        {item.name}
                    </span>
                {/if}
                <p
                    class="mt-auto pt-16 font-heading text-6xl font-semibold tracking-tighter tabular-nums transition-colors duration-150 delay-75 group-hover:text-background group-hover:delay-0 group-has-focus-visible:text-background group-has-focus-visible:delay-75 motion-reduce:transition-none sm:text-7xl"
                >
                    {item.value}
                </p>
                <p
                    class="mt-3 max-w-64 lg:min-h-[2lh] text-pretty text-muted-foreground transition-colors duration-150 delay-100 group-hover:text-background/75 group-hover:delay-0 group-has-focus-visible:text-background/75 group-has-focus-visible:delay-50 motion-reduce:transition-none"
                >
                    {item.result}
                </p>
                <a
                    href={item.href}
                    class="mt-8 inline-flex items-center gap-2 font-medium outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring focus-visible:after:ring-inset transition-colors duration-150 delay-150 group-hover:text-background group-hover:delay-0 group-has-focus-visible:text-background group-has-focus-visible:delay-0 motion-reduce:transition-none"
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
                        class="size-5 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 motion-reduce:transition-none"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </a>
            </li>
        {/each}
    </ul>
</section>
