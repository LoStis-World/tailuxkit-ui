<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorLinksItem = ErrorLink & { description?: string };

    export type ErrorLinksSearch = {
        action: string;
        name?: string;
        label?: string;
        placeholder?: string;
        submitLabel?: string;
    };

    export type ErrorLinksProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        statusLabel?: string;
        title?: string;
        description?: string;
        search?: ErrorLinksSearch | null;
        linksLabel?: string;
        links?: ErrorLinksItem[];
        primary?: ErrorLink | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        status = 404,
        statusLabel = 'Error',
        title = 'We could not find that page',
        description = 'Search for what you need, or pick one of the pages below.',
        search = { action: '#' },
        linksLabel = 'Popular pages',
        links = [
            {
                label: 'Documentation',
                href: '#',
                description: 'Guides and references for every feature.',
            },
            {
                label: 'Pricing',
                href: '#',
                description: 'Plans, limits and what each one includes.',
            },
            {
                label: 'Blog',
                href: '#',
                description: 'Product news and articles from the team.',
            },
            {
                label: 'Help center',
                href: '#',
                description: 'Answers to common questions, or ask us.',
            },
        ],
        primary = { label: 'Back to home', href: '/' },
        actions,
        class: className,
        ...restProps
    }: ErrorLinksProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-links"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if status}
        <p class="mb-4 text-sm font-medium text-primary">
            {statusLabel}
            {status}
        </p>
    {/if}

    <Heading as="h1" class="mb-0">
        {title}
    </Heading>

    {#if description}
        <p class="mt-4 text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    {#if search}
        <form
            role="search"
            action={search.action}
            method="get"
            class="mt-8 flex flex-col gap-3 sm:flex-row"
        >
            <Label for="error-search-{uid}" class="sr-only">
                {search.label ?? 'Search the site'}
            </Label>
            <Input
                id="error-search-{uid}"
                type="search"
                name={search.name ?? 'q'}
                placeholder={search.placeholder ?? 'Search…'}
                class="rounded-full sm:flex-1"
            />
            <Button type="submit" class="rounded-full">
                {search.submitLabel ?? 'Search'}
            </Button>
        </form>
    {/if}

    {#if links.length}
        <nav aria-labelledby="error-links-{uid}" class="mt-12">
            <Heading
                as="h2"
                id="error-links-{uid}"
                class="mb-0 text-xl font-semibold"
            >
                {linksLabel}
            </Heading>
            <ul
                class="mt-4 grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] sm:grid-cols-2"
            >
                {#each links as link, i (i)}
                    <li class="grid">
                        <a
                            href={link.href}
                            class="group/link flex items-start gap-4 bg-muted p-6 outline-none transition-colors duration-500 hover:bg-foreground/10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
                        >
                            <span class="flex-1">
                                <span class="block leading-snug font-semibold">
                                    {link.label}
                                </span>
                                {#if link.description}
                                    <span
                                        class="mt-1 block text-pretty text-muted-foreground"
                                    >
                                        {link.description}
                                    </span>
                                {/if}
                            </span>
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 16 16"
                                class="mt-1 size-5 shrink-0 fill-none stroke-current stroke-[1.5] text-muted-foreground transition-[translate,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 group-hover/link:text-foreground motion-reduce:transition-none"
                            >
                                <path d="M3 8h10M9 4l4 4-4 4" />
                            </svg>
                        </a>
                    </li>
                {/each}
            </ul>
        </nav>
    {/if}

    {#if actions || primary}
        <div class="mt-10 flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else if primary}
                <Button
                    href={primary.href}
                    variant="outline"
                    class="rounded-full"
                >
                    {primary.label}
                </Button>
            {/if}
        </div>
    {/if}
</section>
