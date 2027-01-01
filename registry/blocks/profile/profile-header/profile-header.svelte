<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileHeaderStat = {
        value: string;
        label: string;
        href?: string;
    };

    export type ProfileHeaderTab = {
        label: string;
        href: string;
        current?: boolean;
    };

    export type ProfileHeaderProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        width?: 'contained' | 'full';
        name?: string;
        handle?: string;
        bio?: string;
        details?: string[];
        cover?: PictureSource;
        coverAlt?: string;
        media?: Snippet;
        picture?: PictureSource;
        avatar?: Snippet;
        stats?: ProfileHeaderStat[];
        primaryAction?: { label: string; href: string } | null;
        secondaryAction?: { label: string; href: string } | null;
        actions?: Snippet;
        tabs?: ProfileHeaderTab[];
        tabsLabel?: string;
    };
</script>

<script lang="ts">
    import { getInitials } from '@/lib/get-initials.js';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        width = 'contained',
        name = 'Runa Holm',
        handle = '@runa',
        bio = 'Walks the outer coast of Lofoten in every season and writes down where the path disappears at high tide.',
        details = ['Hamnøy, Norway', 'On Skerry since 2021'],
        cover,
        coverAlt = '',
        media,
        picture,
        avatar,
        stats = [
            { value: '48', label: 'routes' },
            { value: '1,930', label: 'followers' },
            { value: '234', label: 'days outside' },
        ],
        primaryAction = { label: 'Follow', href: '#' },
        secondaryAction = { label: 'Message', href: '#' },
        actions,
        tabs = [
            { label: 'Routes', href: '#', current: true },
            { label: 'Photos', href: '#' },
            { label: 'Notes', href: '#' },
            { label: 'About', href: '#' },
        ],
        tabsLabel = 'Profile',
        class: className,
        ...restProps
    }: ProfileHeaderProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="profile-header"
    data-width={width}
    {...restProps}
    class={cn(
        'group/profile mx-auto max-w-6xl px-4 pt-4 pb-10 [--inset:1rem] [--notch:3.75rem] data-[width=full]:max-w-none data-[width=full]:px-0 data-[width=full]:pt-0 data-[width=full]:[--inset:calc(max(0px,(100%-72rem)/2)+2rem)] sm:px-6 sm:pt-6 sm:[--inset:2rem] sm:[--notch:5rem] sm:data-[width=full]:[--inset:calc(max(0px,(100%-72rem)/2)+3.5rem)]',
        className,
    )}
>
    <div
        data-tlxk="profile-header-cover"
        class="h-44 min-h-0 overflow-clip rounded-[calc(var(--radius)*2.5)] bg-[oklch(0.86_0_0)] mask-[radial-gradient(circle_at_calc(var(--notch)+var(--inset))_100%,transparent_var(--notch),#000_calc(var(--notch)+0.75px))] sm:h-72 group-data-[width=full]/profile:rounded-none sm:group-data-[width=full]/profile:h-96 dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else if cover}
            <Picture
                src={cover}
                alt={coverAlt}
                sizes={width === 'full'
                    ? '100vw'
                    : '(min-width: 72rem) 69rem, 100vw'}
                box={3.8}
            />
        {/if}
    </div>

    <div
        class="group-data-[width=full]/profile:mx-auto group-data-[width=full]/profile:max-w-6xl group-data-[width=full]/profile:px-4 sm:group-data-[width=full]/profile:px-6"
    >
        <div class="px-4 sm:px-8">
            <div class="flex items-start justify-between gap-4">
                <div
                    aria-hidden="true"
                    data-tlxk="profile-header-avatar"
                    class="-mt-[calc(var(--notch)-0.375rem)] ms-1.5 grid size-[calc(var(--notch)*2-0.75rem)] shrink-0 place-items-center overflow-clip rounded-full bg-[oklch(0.8_0_0)] font-heading text-3xl font-semibold text-black/60 dark:bg-[oklch(0.38_0_0)] dark:text-white/70 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if avatar}
                        {@render avatar()}
                    {:else if picture}
                        <Picture src={picture} alt="" sizes="160px" box={1} />
                    {:else}
                        {getInitials(name)}
                    {/if}
                </div>
                <div class="flex flex-wrap justify-end gap-2 pt-4">
                    {#if actions}
                        {@render actions()}
                    {:else}
                        {#if secondaryAction}
                            <Button
                                href={secondaryAction.href}
                                variant="outline"
                            >
                                {secondaryAction.label}
                            </Button>
                        {/if}
                        {#if primaryAction}
                            <Button href={primaryAction.href}>
                                {primaryAction.label}
                            </Button>
                        {/if}
                    {/if}
                </div>
            </div>

            <div
                class="mt-4 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            >
                <div>
                    <Heading as="h1" class="mb-0">{name}</Heading>
                    {#if handle}
                        <p class="mt-1 text-muted-foreground">{handle}</p>
                    {/if}
                    {#if bio}
                        <p class="mt-4 max-w-xl text-pretty">{bio}</p>
                    {/if}
                    {#if details.length}
                        <ul
                            role="list"
                            class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground"
                        >
                            {#each details as detail, d (d)}
                                <li>{detail}</li>
                            {/each}
                        </ul>
                    {/if}
                </div>
                {#if stats.length}
                    <ul role="list" class="flex flex-wrap gap-x-10 gap-y-4">
                        {#each stats as stat (stat.label)}
                            <li>
                                <svelte:element
                                    this={stat.href ? 'a' : 'p'}
                                    href={stat.href}
                                    class="block rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [a&]:hover:[&>span:last-child]:underline"
                                >
                                    <span
                                        class="block font-heading text-2xl font-semibold tracking-tight tabular-nums"
                                    >
                                        {stat.value}
                                    </span>
                                    <span
                                        class="text-muted-foreground underline-offset-4"
                                    >
                                        {stat.label}
                                    </span>
                                </svelte:element>
                            </li>
                        {/each}
                    </ul>
                {/if}
            </div>
        </div>

        {#if tabs.length}
            <nav aria-label={tabsLabel} class="mt-8 border-b sm:px-4">
                <ul
                    role="list"
                    class="flex gap-x-1 overflow-x-auto [scrollbar-width:none]"
                >
                    {#each tabs as tab (tab.label)}
                        <li>
                            <a
                                href={tab.href}
                                aria-current={tab.current ? 'page' : undefined}
                                class="relative flex h-12 items-center rounded-t-md px-4 whitespace-nowrap text-muted-foreground transition-colors outline-none before:absolute before:inset-x-4 before:bottom-0 before:h-0.5 before:origin-center before:scale-x-0 before:rounded-full before:bg-primary hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current=page]:font-medium aria-[current=page]:text-foreground aria-[current=page]:before:scale-x-100 motion-safe:before:transition-[scale] motion-safe:before:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                            >
                                {tab.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
        {/if}
    </div>
</section>
