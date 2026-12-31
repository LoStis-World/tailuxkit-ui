<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesNotchItem = {
        title: string;
        description?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
        icon?: Snippet;
    };

    export type FeaturesNotchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FeaturesNotchItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Features',
        title = 'The quiet parts of a full calendar',
        description = 'You set these up once. After that they run on their own.',
        items = [
            {
                title: 'Waiting list',
                description:
                    'When someone cancels, the next person in line gets the slot by text message.',
                href: '#',
            },
            {
                title: 'Deposits',
                description:
                    'Ask for part of the price up front and people think twice before not showing up.',
                href: '#',
            },
            {
                title: 'Group sessions',
                description:
                    'Open one slot to twelve people and stop taking names by hand.',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: FeaturesNotchProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="features-notch"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-4xl">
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
    </div>

    <ul
        role="list"
        class="mt-18 grid gap-x-4 sm:mt-22 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each items as item, i (item.title)}
            <li class="group/notch relative flex">
                <span
                    aria-hidden="true"
                    class="absolute -top-6 right-8 z-1 grid size-12 place-items-center rounded-full bg-primary text-sm text-primary-foreground transition-[scale,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/notch:scale-110 group-has-[a:focus-visible]/notch:scale-110 motion-reduce:transition-none [&_svg]:size-5"
                >
                    {#if item.icon}
                        {@render item.icon()}
                    {:else if item.href}
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            class="transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/notch:rotate-45 group-has-[a:focus-visible]/notch:rotate-45 motion-reduce:transition-none"
                        >
                            <path
                                d="M7 17 17 7M8 7h9v9"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    {:else}
                        {i + 1}
                    {/if}
                </span>
                <div
                    class="flex w-full flex-col overflow-clip rounded-[calc(var(--radius)*3)] bg-muted text-foreground mask-[radial-gradient(circle_2rem_at_calc(100%-3.5rem)_0,#0000_calc(100%-0.5px),#000)]"
                >
                    {#if item.image}
                        <Picture
                            box={4 / 3}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 25}rem, (min-width: 64rem) ${zoom * 31}vw, (min-width: 48rem) ${zoom * 46}vw, ${zoom * 92}vw`}
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            decoding="async"
                            class="aspect-4/3 w-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            style:--shade="{((i % 5) + 1) * 3 + 6}%"
                            class="aspect-4/3 bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)]"
                        ></div>
                    {/if}
                    <div class="flex flex-col gap-2 p-6 sm:p-8">
                        <Heading
                            as="h3"
                            class="mb-0 text-xl/snug tracking-tight"
                        >
                            {#if item.href}
                                <a
                                    href={item.href}
                                    class="outline-none after:absolute after:inset-0 after:rounded-[calc(var(--radius)*3)] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60"
                                >
                                    {item.title}
                                </a>
                            {:else}
                                {item.title}
                            {/if}
                        </Heading>
                        {#if item.description}
                            <p class="text-pretty text-foreground/75">
                                {item.description}
                            </p>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
