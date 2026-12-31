<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroMockupRelease = {
        version: string;
        date?: string;
        title: string;
        text?: string;
        source?: string;
    };

    export type HeroMockupProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        url?: string;
        releases?: HeroMockupRelease[];
        actions?: Snippet;
        media?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { BrowserMockup } from '@/components/browser-mockup';

    let {
        ref = $bindable(null),
        eyebrow = 'Version 3 is out',
        title = 'Your team’s releases, on one page',
        description = 'YourProject collects merged work from every repository and turns it into a changelog your customers actually read.',
        primary = { label: 'Get started', href: '#' },
        secondary = { label: 'View changelog', href: '#' },
        url = 'yourproject.com/changelog',
        releases = [
            {
                version: '3.2',
                date: 'May 12',
                title: 'Search that forgives typos',
                text: 'Results show up while you type, and a missing letter no longer hides the page you meant.',
                source: 'web',
            },
            {
                version: '3.1',
                date: 'April 28',
                title: 'Uploads pick up where they stopped',
                text: 'Close the laptop in the middle of a large file. It carries on when you open it again.',
                source: 'api',
            },
            {
                version: '3.0',
                date: 'April 3',
                title: 'A new home screen on phones',
                text: 'The three things you open most now sit within reach of your thumb.',
                source: 'mobile',
            },
        ],
        actions,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroMockupProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-mockup"
    {...restProps}
    class={cn('view-track overflow-x-clip pt-20 sm:pt-28', className)}
>
    <div
        class="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}

        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div class="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:mt-20">
        <BrowserMockup
            {url}
            class="w-full origin-top rounded-b-none border-b-0 mask-[linear-gradient(to_bottom,#000_70%,transparent)] view-steps [--transform-from:perspective(90rem)_rotateX(24deg)_scale(0.92)] [--transform-to:perspective(90rem)_rotateX(0deg)_scale(1)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:exit-crossing] [--view-from:0] [--view-steps:view-transform] [--view-to:0.36]"
        >
            {#if media}
                <div class="max-h-[44rem] overflow-clip">
                    {@render media()}
                </div>
            {:else}
                <div
                    aria-hidden="true"
                    class="flex flex-col bg-background px-5 pb-16 sm:px-12"
                >
                    {#each releases as release, i (i)}
                        <div
                            data-first={i === 0 || undefined}
                            class="group/release grid gap-x-8 gap-y-2 border-b py-8 sm:grid-cols-[9rem_1fr_auto] sm:py-10"
                        >
                            <div
                                class="flex items-baseline gap-3 sm:flex-col sm:gap-1"
                            >
                                <p
                                    class="font-heading text-2xl font-semibold tracking-tight tabular-nums group-data-first/release:text-primary"
                                >
                                    {release.version}
                                </p>
                                {#if release.date}
                                    <p class="text-sm text-muted-foreground">
                                        {release.date}
                                    </p>
                                {/if}
                            </div>
                            <div>
                                <p class="font-medium tracking-tight">
                                    {release.title}
                                </p>
                                {#if release.text}
                                    <p
                                        class="mt-1 max-w-lg text-pretty text-muted-foreground"
                                    >
                                        {release.text}
                                    </p>
                                {/if}
                            </div>
                            {#if release.source}
                                <p
                                    class="justify-self-start rounded-full border px-3 py-1 text-sm self-start text-muted-foreground"
                                >
                                    {release.source}
                                </p>
                            {/if}
                        </div>
                    {/each}
                </div>
            {/if}
        </BrowserMockup>
    </div>
</section>
