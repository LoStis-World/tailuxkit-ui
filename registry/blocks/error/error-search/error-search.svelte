<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorSearchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        action?: string;
        queryName?: string;
        searchLabel?: string;
        placeholder?: string;
        submitLabel?: string;
        suggestionsLabel?: string;
        suggestions?: ErrorLink[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import * as InputGroup from '@/components/ui/input-group';
    import { Kbd } from '@/components/ui/kbd';
    import { Label } from '@/components/ui/label';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        status = 404,
        title = 'We could not find that page',
        description = 'The link may be old or have a typo. Search for what you were looking for.',
        action = '/search',
        queryName = 'q',
        searchLabel = 'Search the site',
        placeholder = 'Albums, sharing, storage…',
        submitLabel = 'Search',
        suggestionsLabel = 'Often searched',
        suggestions = [
            { label: 'Share an album', href: '#' },
            { label: 'Storage plans', href: '#' },
            { label: 'Import from your phone', href: '#' },
            { label: 'Delete my account', href: '#' },
        ],
        class: className,
        ...restProps
    }: ErrorSearchProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="error-search"
    {...restProps}
    class={cn(
        'mx-auto flex min-h-[60svh] max-w-2xl flex-col justify-center px-4 py-20 text-center sm:px-6',
        className,
    )}
>
    {#if status}
        <p class="text-sm font-medium text-primary">{status}</p>
    {/if}
    <Heading as="h1" class="mt-3 mb-0 text-balance">{title}</Heading>
    {#if description}
        <p class="mt-4 text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <form
        {action}
        method="get"
        role="search"
        class="mx-auto mt-8 flex w-full max-w-md gap-2"
    >
        <Label for="{uid}-q" class="sr-only">{searchLabel}</Label>
        <InputGroup.Root class="h-11 rounded-full">
            <InputGroup.Addon class="ps-4">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                </svg>
            </InputGroup.Addon>
            <InputGroup.Input
                id="{uid}-q"
                type="search"
                name={queryName}
                {placeholder}
                class="h-full"
            />
            <InputGroup.Addon
                align="inline-end"
                class="pe-4 pointer-coarse:hidden"
            >
                <Kbd aria-hidden="true">↵</Kbd>
            </InputGroup.Addon>
        </InputGroup.Root>
        <Button type="submit" size="lg" class="h-11 rounded-full">
            {submitLabel}
        </Button>
    </form>
    {#if suggestions.length}
        <nav aria-label={suggestionsLabel} class="mt-8">
            <p class="text-sm text-muted-foreground">{suggestionsLabel}</p>
            <ul role="list" class="mt-3 flex flex-wrap justify-center gap-2">
                {#each suggestions as link (link.href + link.label)}
                    <li>
                        <a
                            href={link.href}
                            class="inline-flex rounded-full border px-3.5 py-1.5 text-sm transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                        >
                            {link.label}
                        </a>
                    </li>
                {/each}
            </ul>
        </nav>
    {/if}
</section>
