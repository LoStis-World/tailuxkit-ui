<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfilePortraitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        role?: string;
        handle?: string;
        pronouns?: string;
        bio?: string;
        picture?: PictureSource;
        pictureAlt?: string;
        media?: Snippet;
        cutout?: boolean;
        facts?: { label: string; value: string }[];
        links?: { label: string; detail?: string; href: string }[];
        linksLabel?: string;
        primaryAction?: { label: string; href: string } | null;
        secondaryAction?: { label: string; href: string } | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Badge } from '@/components/ui/badge';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        name = 'Runa Holm',
        role = 'Coast walker',
        handle = '@runa',
        pronouns = 'she/her',
        bio = 'Walks the outer coast of Lofoten in every season and writes down where the path disappears at high tide.',
        picture,
        pictureAlt = '',
        media,
        cutout = false,
        facts = [
            { label: 'Member since', value: 'March 2021' },
            { label: 'Lives in', value: 'Hamnøy, Norway' },
            { label: 'Routes', value: '48 published' },
            { label: 'Last walk', value: 'Bunes at low tide' },
        ],
        links = [
            { label: 'Instagram', detail: 'runa.walks', href: '#' },
            { label: 'YouTube', detail: 'runaholm', href: '#' },
            { label: 'Website', detail: 'example.com/runa', href: '#' },
        ],
        linksLabel = 'Elsewhere',
        primaryAction = { label: 'Follow', href: '#' },
        secondaryAction = { label: 'Message', href: '#' },
        actions,
        class: className,
        ...restProps
    }: ProfilePortraitProps = $props();

    const shown = $derived(links.filter(({ href }) => opens(href)));

    function opens(href: string) {
        try {
            return ['http:', 'https:', 'mailto:', 'tel:'].includes(
                new URL(href, 'https://example.com').protocol,
            );
        } catch {
            return false;
        }
    }
</script>

<section
    bind:this={ref}
    data-tlxk="profile-portrait"
    data-cutout={cutout ? '' : undefined}
    {...restProps}
    class={cn(
        'group/portrait overflow-x-clip px-4 py-8 sm:px-6 sm:py-12',
        className,
    )}
>
    <div class="@container mx-auto max-w-6xl">
        <div
            style:--chars={Math.max(name.length, 6)}
            class="relative isolate grid place-items-center text-[length:min(calc(100cqi/(var(--chars)*max(0.53,var(--kit-fit,0.53)))),15rem)]"
        >
            <Heading
                as="h1"
                class="absolute top-1/2 left-1/2 -z-1 mb-0 -translate-1/2 text-[length:inherit] leading-none font-bold tracking-tighter whitespace-nowrap"
            >
                {name}
            </Heading>
            <div
                data-tlxk="profile-portrait-picture"
                class="relative aspect-4/5 min-h-0 w-[clamp(11rem,38cqi,24rem)] overflow-clip rounded-[calc(var(--radius)*3)] bg-[oklch(0.5_0_0)] group-data-cutout/portrait:rounded-none group-data-cutout/portrait:bg-transparent after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:via-black/40 after:to-transparent group-data-cutout/portrait:after:hidden [&_img]:size-full [&_img]:object-cover group-data-cutout/portrait:[&_img]:object-contain group-data-cutout/portrait:[&_img]:object-bottom [&_picture]:contents"
            >
                {#if media}
                    {@render media()}
                {:else if picture}
                    <Picture
                        src={picture}
                        alt={pictureAlt}
                        sizes="(min-width: 64rem) 24rem, 40vw"
                        box={0.8}
                    />
                {/if}
                {#if !cutout}
                    <span
                        aria-hidden="true"
                        class="absolute top-1/2 left-1/2 z-1 -translate-1/2 font-heading leading-none font-bold tracking-tighter whitespace-nowrap text-white"
                    >
                        {name}
                    </span>
                {/if}
            </div>
            {#if role}
                <Badge
                    variant="outline"
                    class="absolute bottom-0 z-1 h-8 translate-y-1/2 bg-background px-4 text-sm dark:bg-background"
                >
                    {role}
                </Badge>
            {/if}
        </div>

        <div
            class="mt-12 grid gap-x-16 gap-y-10 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
        >
            <div>
                {#if handle || pronouns}
                    <p class="flex flex-wrap gap-x-4 text-muted-foreground">
                        {#if handle}
                            <span>{handle}</span>
                        {/if}
                        {#if pronouns}
                            <span>{pronouns}</span>
                        {/if}
                    </p>
                {/if}
                {#if bio}
                    <p class="mt-2 max-w-prose text-pretty">{bio}</p>
                {/if}
                <div class="mt-6 flex flex-wrap gap-2 empty:hidden">
                    {#if actions}
                        {@render actions()}
                    {:else}
                        {#if primaryAction}
                            <Button href={primaryAction.href}>
                                {primaryAction.label}
                            </Button>
                        {/if}
                        {#if secondaryAction}
                            <Button
                                href={secondaryAction.href}
                                variant="outline"
                            >
                                {secondaryAction.label}
                            </Button>
                        {/if}
                    {/if}
                </div>
            </div>
            <div class="grid content-start gap-8">
                {#if facts.length}
                    <dl class="grid grid-cols-2 gap-x-8 gap-y-6">
                        {#each facts as fact, f (f)}
                            <div>
                                <dt class="text-sm text-muted-foreground">
                                    {fact.label}
                                </dt>
                                <dd class="mt-0.5 font-medium text-pretty">
                                    {fact.value}
                                </dd>
                            </div>
                        {/each}
                    </dl>
                {/if}
                {#if shown.length}
                    <ul
                        role="list"
                        aria-label={linksLabel}
                        class="grid grid-cols-2 gap-x-8 gap-y-6"
                    >
                        {#each shown as link, l (l)}
                            <li>
                                <a
                                    href={link.href}
                                    rel="me noopener"
                                    class="group/link block rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    <span
                                        class="block text-sm text-muted-foreground"
                                    >
                                        {link.label}
                                    </span>
                                    <span
                                        class="mt-0.5 block font-medium wrap-anywhere underline-offset-4 group-hover/link:underline"
                                    >
                                        {link.detail || link.label}
                                    </span>
                                </a>
                            </li>
                        {/each}
                    </ul>
                {/if}
            </div>
        </div>
    </div>
</section>
