<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactLink = { label: string; href: string };

    export type ContactChannel = {
        title: string;
        description: string;
        link: ContactLink;
    };

    export type ContactCardsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        channels?: ContactChannel[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const icons = [
        'M3 11l18-7-7 18-2-8-9-3z',
        'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
        'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',
    ];

    const defaultChannels: ContactChannel[] = [
        {
            title: 'Sales',
            description:
                'Questions about plans, billing or a custom setup for your team.',
            link: {
                label: 'sales@example.com',
                href: 'mailto:sales@example.com',
            },
        },
        {
            title: 'Support',
            description:
                'Something not working? Write to us and a person answers, usually within the hour.',
            link: {
                label: 'support@example.com',
                href: 'mailto:support@example.com',
            },
        },
        {
            title: 'Press',
            description:
                'Logos, screenshots and a short company profile for articles.',
            link: { label: 'Open the press kit', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Contact',
        title = 'Talk to the right person',
        description = 'Pick the team that fits your question. Each address goes straight to people who can help.',
        channels = defaultChannels,
        class: className,
        ...restProps
    }: ContactCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="contact-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto max-w-2xl text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul class="mt-12 grid gap-6 md:grid-cols-3">
        {#each channels as channel, i (channel.title)}
            <li
                class="flex flex-col rounded-3xl border bg-card p-6 text-card-foreground sm:p-8"
            >
                <span
                    aria-hidden="true"
                    class="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-5"
                    >
                        <path d={icons[i % icons.length]} />
                    </svg>
                </span>
                <Heading as="h3" class="mt-6 mb-0 text-lg/snug text-current">
                    {channel.title}
                </Heading>
                <p class="mt-2 text-sm text-pretty text-muted-foreground">
                    {channel.description}
                </p>
                <a
                    href={channel.link.href}
                    class="mt-6 inline-flex items-center gap-2 self-start rounded-md text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {channel.link.label}
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        class="size-4"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </a>
            </li>
        {/each}
    </ul>
</section>
