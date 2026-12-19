<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroMockupProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        url?: string;
        actions?: Snippet;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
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
        actions,
        media,
        class: className,
        ...restProps
    }: HeroMockupProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-mockup"
    {...restProps}
    class={cn('overflow-x-clip pt-20 sm:pt-28', className)}
>
    <div
        class="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if eyebrow}
            <p
                class="mb-6 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
                {eyebrow}
            </p>
        {/if}

        <Heading as="h1" display class="mb-0">{title}</Heading>

        {#if description}
            <p class="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div class="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
        <BrowserMockup
            {url}
            class="w-full rounded-b-none border-b-0 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
        >
            {#if media}
                {@render media()}
            {:else}
                <div
                    aria-hidden="true"
                    class="flex flex-col gap-6 bg-background p-6 sm:p-10"
                >
                    {#each ['3.2.0', '3.1.4', '3.1.3'] as version (version)}
                        <div class="grid gap-3 sm:grid-cols-[8rem_1fr]">
                            <p class="text-sm text-muted-foreground">
                                {version}
                            </p>
                            <div class="flex flex-col gap-2">
                                <div
                                    class="h-3 w-2/3 rounded-full bg-foreground/15"
                                ></div>
                                <div
                                    class="h-2.5 w-full rounded-full bg-foreground/8"
                                ></div>
                                <div
                                    class="h-2.5 w-5/6 rounded-full bg-foreground/8"
                                ></div>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}
        </BrowserMockup>
    </div>
</section>
