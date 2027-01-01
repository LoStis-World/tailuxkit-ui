<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileWork = {
        title: string;
        detail?: string;
        href?: string;
        picture?: PictureSource;
        pictureAlt?: string;
    };

    export type ProfileWorksProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        about?: string;
        facts?: { label: string; value: string }[];
        works?: ProfileWork[];
        pinnedLabel?: string;
        media?: Snippet<[ProfileWork, number]>;
        link?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Routes by Runa',
        about = 'I walk every route twice, once in each direction, and only then write it down. If a stretch is under water at high tide, it says so in the first line.',
        facts = [
            { label: 'Home coast', value: 'Lofoten, Norway' },
            { label: 'Favorite season', value: 'Late September' },
            { label: 'Longest route', value: '61 km in four days' },
        ],
        works = [
            {
                title: 'Around Reinefjord before the ferry',
                detail: '14 km, one steep hour',
                href: '#',
            },
            {
                title: 'Bunes at low tide',
                detail: '11 km, dry feet until 14:00',
                href: '#',
            },
            {
                title: 'The cabins of Sakrisøy',
                detail: '5 km, all on gravel',
                href: '#',
            },
            {
                title: 'Three lakes, no path',
                detail: '19 km, map and compass',
                href: '#',
            },
            {
                title: 'Last light at the lighthouse',
                detail: '8 km, bring a lamp',
                href: '#',
            },
        ],
        pinnedLabel = 'Pinned',
        media,
        link = { label: 'See all 48 routes', href: '#' },
        class: className,
        ...restProps
    }: ProfileWorksProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="profile-works"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[18rem_minmax(0,1fr)]',
        className,
    )}
>
    <div class="self-start lg:sticky lg:top-12">
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if about}
            <p class="mt-4 text-pretty text-muted-foreground">{about}</p>
        {/if}
        {#if facts.length}
            <dl class="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {#each facts as fact (fact.label)}
                    <div>
                        <dt class="text-sm text-muted-foreground">
                            {fact.label}
                        </dt>
                        <dd class="font-medium">{fact.value}</dd>
                    </div>
                {/each}
            </dl>
        {/if}
        {#if link}
            <Button href={link.href} variant="outline" class="mt-8">
                {link.label}
            </Button>
        {/if}
    </div>

    <ul role="list" class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6">
        {#each works as work, w (w)}
            <li
                data-tlxk="profile-works-item"
                class="group/work relative first:col-span-2"
            >
                <div
                    class="aspect-4/5 min-h-0 overflow-clip rounded-[calc(var(--radius)*1.8)] bg-[oklch(0.88_0_0)] group-first/work:aspect-16/10 group-has-[a:focus-visible]/work:ring-[3px] group-has-[a:focus-visible]/work:ring-ring/50 dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover motion-safe:[&_img]:transition-[scale] motion-safe:[&_img]:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:[&_img]:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-has-[a:hover]/work:[&_img]:scale-105 [&_picture]:contents"
                >
                    {#if media}
                        {@render media(work, w)}
                    {:else if work.picture}
                        <Picture
                            src={work.picture}
                            alt={work.pictureAlt ?? ''}
                            loading="lazy"
                            sizes={w
                                ? '(min-width: 72rem) 24rem, 50vw'
                                : '(min-width: 72rem) 49rem, 100vw'}
                            box={w ? 0.8 : 1.6}
                        />
                    {/if}
                </div>
                <Heading
                    as="h3"
                    class="mt-3 mb-0 text-base group-first/work:text-xl"
                >
                    {#if work.href}
                        <a
                            href={work.href}
                            class="underline-offset-4 outline-none after:absolute after:inset-0 hover:underline"
                        >
                            {work.title}
                        </a>
                    {:else}
                        {work.title}
                    {/if}
                </Heading>
                {#if work.detail}
                    <p class="mt-0.5 text-muted-foreground">{work.detail}</p>
                {/if}
                {#if w === 0 && pinnedLabel}
                    <p
                        class="absolute top-4 left-4 rounded-full bg-background px-3 py-1 text-sm font-medium text-foreground"
                    >
                        {pinnedLabel}
                    </p>
                {/if}
            </li>
        {/each}
    </ul>
</section>
