<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroWiperSlide = {
        eyebrow?: string;
        title: string;
        description?: string;
        link?: HeroLink;
    };

    export type HeroWiperProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        slides?: HeroWiperSlide[];
        value?: number;
        controls?: 'both' | 'next' | 'prev' | 'none';
        hover?: boolean;
        nextLabel?: string;
        prevLabel?: string;
        children?: Snippet;
    };

    export type HeroWiperItemProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    >;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { WiperPanels } from '@/components/wiper-panels';
    import Item from './hero-wiper-item.svelte';

    const tones = [
        'bg-primary text-primary-foreground',
        'bg-foreground text-background',
        'bg-muted text-foreground',
    ];

    let {
        ref = $bindable(null),
        slides = [
            {
                eyebrow: 'Capture',
                title: 'Write it down before it is gone',
                description:
                    'Open YourProject with one key and start typing. The note saves while you write.',
                link: { label: 'Start writing', href: '#' },
            },
            {
                eyebrow: 'Organise',
                title: 'Notes that sort themselves',
                description:
                    'Tags, links and dates are picked up as you type, so no note ends up in the wrong folder.',
                link: { label: 'See how it sorts', href: '#' },
            },
            {
                eyebrow: 'Find',
                title: 'The right page in two keystrokes',
                description:
                    'Search reads every note, list and attachment, and shows the match while you are still typing.',
                link: { label: 'Try the search', href: '#' },
            },
        ],
        value = $bindable(0),
        controls = 'both',
        hover = false,
        nextLabel = 'Show next slide',
        prevLabel = 'Show previous slide',
        children,
        class: className,
        ...restProps
    }: HeroWiperProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-wiper"
    aria-roledescription="carousel"
    aria-label="Highlights"
    {...restProps}
    class={cn('w-full', className)}
>
    <WiperPanels.Root
        bind:value
        {controls}
        {hover}
        {nextLabel}
        {prevLabel}
        class="min-h-[min(44rem,88svh)]"
    >
        {#if children}
            {@render children()}
        {:else}
            {#each slides as item, index (index)}
                <Item class={tones[index % tones.length]}>
                    {#if item.eyebrow}
                        <p
                            class="mb-6 text-sm font-medium tracking-wide uppercase opacity-80"
                        >
                            {item.eyebrow}
                        </p>
                    {/if}
                    <Heading
                        as={index === 0 ? 'h1' : 'h2'}
                        display
                        class="mb-0 max-w-[16ch] text-current"
                    >
                        {item.title}
                    </Heading>
                    {#if item.description}
                        <p class="mt-6 max-w-xl text-lg text-pretty opacity-80">
                            {item.description}
                        </p>
                    {/if}
                    {#if item.link}
                        <div class="mt-10">
                            <Button
                                href={item.link.href}
                                size="lg"
                                variant="outline"
                                class="border-current bg-transparent text-current hover:bg-current/10 hover:text-current"
                            >
                                {item.link.label}
                            </Button>
                        </div>
                    {/if}
                </Item>
            {/each}
        {/if}
    </WiperPanels.Root>
</section>
