<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileLink = {
        label: string;
        detail?: string;
        href: string;
    };

    export type ProfileContact = {
        email?: string;
        phone?: string;
        website?: string;
        organization?: string;
    };

    export type ProfileLinksProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        role?: string;
        bio?: string;
        picture?: PictureSource;
        pictureAlt?: string;
        media?: Snippet;
        links?: ProfileLink[];
        linksLabel?: string;
        contact?: ProfileContact | null;
        saveLabel?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        name = 'Runa Holm',
        role = 'Coast walker and route writer',
        bio = 'New routes on the first Sunday of the month, as soon as I have walked them twice.',
        picture,
        pictureAlt = '',
        media,
        links = [
            {
                label: 'Bunes at low tide',
                detail: 'The newest route, 11 km',
                href: '#',
            },
            {
                label: 'All 48 routes',
                detail: 'On Skerry, with maps',
                href: '#',
            },
            {
                label: 'The tide letter',
                detail: 'One email a month',
                href: '#',
            },
            {
                label: 'Walk with me',
                detail: 'Six people, from May to September',
                href: '#',
            },
        ],
        linksLabel = 'Links',
        contact = {
            email: 'runa@example.com',
            website: 'https://example.com/runa',
            organization: 'Skerry',
        },
        saveLabel = 'Save contact',
        note,
        class: className,
        ...restProps
    }: ProfileLinksProps = $props();

    const shown = $derived(links.filter(({ href }) => opens(href)));
    const fileName = $derived(
        name
            .normalize('NFD')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'contact',
    );

    function opens(href: string) {
        try {
            return ['http:', 'https:', 'mailto:', 'tel:'].includes(
                new URL(href, 'https://example.com').protocol,
            );
        } catch {
            return false;
        }
    }

    function escape(text: string) {
        return text
            .replace(/[\\,;]/g, (char) => `\\${char}`)
            .replace(/\r\n|\r|\n/g, '\\n');
    }

    function card({ email, phone, website, organization }: ProfileContact) {
        const words = name.trim().split(/\s+/);
        const lines = [
            ['N', `${escape(words.pop() ?? '')};${escape(words.join(' '))};;;`],
            ['FN', escape(name)],
            ['ORG', organization && escape(organization)],
            ['TITLE', role && escape(role)],
            ['EMAIL', email && escape(email)],
            ['TEL', phone && escape(phone)],
            ['URL', website && escape(website)],
        ]
            .filter(([, value]) => value)
            .map(([key, value]) => `${key}:${value}`);

        return `data:text/vcard;charset=utf-8,${encodeURIComponent(
            ['BEGIN:VCARD', 'VERSION:3.0', ...lines, 'END:VCARD', ''].join(
                '\r\n',
            ),
        )}`;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="profile-links"
    {...restProps}
    class={cn('grid place-items-center px-4 py-12 sm:py-20', className)}
>
    <div
        class="w-full max-w-md overflow-clip rounded-[calc(var(--radius)*2.5)] border bg-card text-card-foreground shadow-xl shadow-black/5 dark:shadow-black/40"
    >
        <div
            data-tlxk="profile-links-picture"
            class="h-64 min-h-0 bg-[oklch(0.86_0_0)] mask-b-from-45% mask-b-to-100% dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if media}
                {@render media()}
            {:else if picture}
                <Picture
                    src={picture}
                    alt={pictureAlt}
                    sizes="(min-width: 28rem) 28rem, 100vw"
                    box={1.75}
                />
            {/if}
        </div>

        <div class="relative -mt-6 p-5 pt-0 sm:p-7 sm:pt-0">
            <Heading as="h1" class="mb-0">{name}</Heading>
            {#if role}
                <p class="mt-1 text-muted-foreground">{role}</p>
            {/if}
            {#if bio}
                <p class="mt-4 text-pretty">{bio}</p>
            {/if}

            {#if shown.length}
                <nav aria-label={linksLabel} class="mt-6">
                    <ul
                        role="list"
                        class="-mx-3 [&:has(a:hover)_a:not(:hover)]:text-muted-foreground"
                    >
                        {#each shown as link, l (l)}
                            <li
                                class="relative not-first:before:absolute not-first:before:inset-x-3 not-first:before:top-0 not-first:before:h-px not-first:before:bg-border"
                            >
                                <a
                                    href={link.href}
                                    rel="me"
                                    class="group/link flex items-center gap-4 rounded-[calc(var(--radius)*1.2)] px-3 py-3.5 transition-colors duration-300 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    <span
                                        class="min-w-0 flex-1 motion-safe:transition-[translate] motion-safe:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-hover/link:translate-x-1.5"
                                    >
                                        <span class="block font-medium">
                                            {link.label}
                                        </span>
                                        {#if link.detail}
                                            <span
                                                class="block text-sm text-muted-foreground"
                                            >
                                                {link.detail}
                                            </span>
                                        {/if}
                                    </span>
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        aria-hidden="true"
                                        class="size-5 shrink-0"
                                    >
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </a>
                            </li>
                        {/each}
                    </ul>
                </nav>
            {/if}

            {#if contact}
                <Button
                    href={card(contact)}
                    download="{fileName}.vcf"
                    class="mt-5 w-full"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
                    </svg>
                    {saveLabel}
                </Button>
            {/if}
            {#if note}
                <p class="mt-4 text-center text-sm text-muted-foreground">
                    {note}
                </p>
            {/if}
        </div>
    </div>
</section>
