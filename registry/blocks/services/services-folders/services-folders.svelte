<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesFoldersItem = {
        tab: string;
        title: string;
        description?: string;
        points?: string[];
        image?: PictureSource;
        alt?: string;
    };

    export type ServicesFoldersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: ServicesFoldersItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'Everything we do, filed in one drawer',
        description = 'Four folders. Take one out, or hand us the whole drawer.',
        items = [
            {
                tab: 'Identity',
                title: 'A name and a look people remember',
                description:
                    'We sort out what you stand for first. The logo, the colors and the type follow from that.',
                points: ['Naming', 'Logo and type', 'Guidelines'],
            },
            {
                tab: 'Websites',
                title: 'Pages your team can edit without us',
                description:
                    'Design and code come from the same four people, so nothing gets lost between a file and a browser.',
                points: ['Design', 'Development', 'Content editing'],
            },
            {
                tab: 'Product',
                title: 'Screens tested before they are built',
                description:
                    'We put prototypes in front of real users early, while changing your mind is still cheap.',
                points: ['Interviews', 'Prototypes', 'Interface design'],
            },
            {
                tab: 'Care',
                title: 'Someone to call after launch',
                description:
                    'Small fixes, updates and one honest report a month about what people do on your site.',
                points: ['Updates', 'Monthly report', 'New pages'],
            },
        ],
        class: className,
        ...restProps
    }: ServicesFoldersProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="services-folders"
    aria-labelledby="{uid}-title"
    style:--folders={items.length}
    {...restProps}
    class={cn(
        'mx-auto max-w-6xl px-4 py-16 [--folders-top:6rem] sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-3 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading id="{uid}-title" as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ol
        role="list"
        class="mt-12 grid auto-rows-fr gap-8 md:[@media(min-height:44rem)]:gap-[30vh]"
    >
        {#each items as item, i (item.tab)}
            <li
                style:--i={i}
                style:--shade="{9 + (i % 4) * 4}%"
                class="top-(--folders-top) flex flex-col [--folder:color-mix(in_oklab,var(--card),var(--foreground)_var(--shade))] md:[@media(min-height:44rem)]:sticky"
            >
                <p
                    class="relative isolate ml-6 flex h-12 w-fit min-w-36 items-center gap-3 px-7 pt-2 font-medium text-card-foreground before:absolute before:inset-0 before:-z-1 before:origin-bottom before:[transform:perspective(3rem)_rotateX(14deg)] before:rounded-t-xl before:bg-(--folder) md:ml-[calc(1.5rem+var(--i)*(100%-3rem)/var(--folders))] md:w-[calc((100%-3rem)/var(--folders)-1rem)] md:min-w-0"
                >
                    <span class="truncate">{item.tab}</span>
                </p>
                <div
                    class="grid flex-1 items-center gap-8 rounded-[calc(var(--radius)*2.5)] bg-(--folder) p-6 text-card-foreground shadow-[0_-1rem_2rem_-1.5rem_oklch(0_0_0/0.35)] sm:p-10 md:min-h-[26rem] md:grid-cols-2"
                >
                    <div>
                        <Heading as="h3" class="mb-0 text-balance">
                            {item.title}
                        </Heading>
                        {#if item.description}
                            <p class="mt-4 max-w-md text-pretty">
                                {item.description}
                            </p>
                        {/if}
                        {#if item.points?.length}
                            <ul
                                role="list"
                                class="mt-8 max-w-md divide-y divide-current/15 border-t border-current/15"
                            >
                                {#each item.points as point (point)}
                                    <li class="py-3">
                                        {point}
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </div>
                    {#if item.image}
                        <Picture
                            box={4 / 3}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 31}rem, (min-width: 48rem) ${zoom * 43}vw, ${zoom * 80}vw`}
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            decoding="async"
                            class="aspect-4/3 w-full rounded-[calc(var(--radius)*1.5)] object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class="aspect-4/3 rounded-[calc(var(--radius)*1.5)] bg-foreground/15"
                        ></div>
                    {/if}
                </div>
            </li>
        {/each}
    </ol>
</section>
