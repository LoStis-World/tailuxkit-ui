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

    const defaultChannels: ContactChannel[] = [
        {
            title: 'Sales',
            description: 'What would this cost for a team of twenty?',
            link: {
                label: 'sales@example.com',
                href: 'mailto:sales@example.com',
            },
        },
        {
            title: 'Support',
            description: 'Something stopped working. Can you take a look?',
            link: {
                label: 'support@example.com',
                href: 'mailto:support@example.com',
            },
        },
        {
            title: 'Press',
            description:
                'I am writing about you. Where do I find logos and pictures?',
            link: { label: 'Open the press kit', href: '#' },
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Contact',
        title = 'Talk to the right person',
        description = 'Find the question that sounds like yours. Each address goes straight to people who can help.',
        channels = defaultChannels,
        class: className,
        ...restProps
    }: ContactCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="contact-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-3">
        {#each channels as channel, i (i)}
            <li
                data-tlxk="contact-cards-channel"
                class="group/channel relative flex flex-col gap-6"
            >
                <p
                    class="relative isolate flex-1 overflow-clip rounded-[calc(var(--radius)*2.5)] rounded-bl-sm bg-muted p-6 leading-relaxed text-pretty transition-colors duration-200 group-focus-within/channel:text-primary-foreground group-hover/channel:text-primary-foreground before:absolute before:inset-0 before:-z-1 before:bg-primary before:[clip-path:circle(0%_at_0%_100%)] group-focus-within/channel:before:[clip-path:circle(150%_at_0%_100%)] group-hover/channel:before:[clip-path:circle(150%_at_0%_100%)] motion-safe:before:transition-[clip-path] motion-safe:before:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] sm:p-8 md:min-h-36"
                >
                    {channel.description}
                </p>
                <div class="px-1">
                    <Heading as="h3" class="mb-0 text-lg/snug">
                        {channel.title}
                    </Heading>
                    <a
                        href={channel.link.href}
                        class="mt-1 inline-block [overflow-wrap:anywhere] text-muted-foreground underline-offset-4 transition-colors duration-300 outline-none group-hover/channel:text-foreground group-hover/channel:underline after:absolute after:inset-0 after:rounded-[calc(var(--radius)*2.5)] focus-visible:text-foreground focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                    >
                        {channel.link.label}
                    </a>
                </div>
            </li>
        {/each}
    </ul>
</section>
