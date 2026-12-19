<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorOfflineProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        checksTitle?: string;
        checks?: string[];
        primary?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'You are offline',
        description = 'This page needs a connection. Anything you typed is still here once you are back.',
        checksTitle = 'Things to check',
        checks = [
            'Wi-Fi or mobile data is switched on',
            'Flight mode is off',
            'Other sites load in a new tab',
        ],
        primary = { label: 'Try again', href: '' },
        class: className,
        ...restProps
    }: ErrorOfflineProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-offline"
    {...restProps}
    class={cn(
        'mx-auto flex min-h-[70svh] max-w-md flex-col items-center justify-center px-4 py-16 text-center sm:px-6',
        className,
    )}
>
    <div
        aria-hidden="true"
        class="relative grid size-20 place-items-center rounded-full bg-muted"
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-9 text-muted-foreground"
        >
            <path
                d="M2 8.8a15 15 0 0 1 20 0M5 12.6a10 10 0 0 1 14 0M8.5 16.4a5 5 0 0 1 7 0M12 20h.01"
            />
            <path
                d="M3 3l18 18"
                class="text-foreground"
                stroke="currentColor"
            />
        </svg>
    </div>
    <Heading as="h1" class="mt-8 mb-0">{title}</Heading>
    {#if description}
        <p class="mt-4 text-pretty text-muted-foreground">{description}</p>
    {/if}
    {#if checks.length}
        <div
            class="mt-8 w-full rounded-[calc(var(--radius)*2)] border p-5 text-start"
        >
            <Heading
                as="h2"
                class="mb-3 text-sm font-medium text-muted-foreground"
            >
                {checksTitle}
            </Heading>
            <ul role="list" class="flex flex-col gap-2.5 text-sm">
                {#each checks as check (check)}
                    <li class="flex items-start gap-3">
                        <span
                            aria-hidden="true"
                            class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                        ></span>
                        {check}
                    </li>
                {/each}
            </ul>
        </div>
    {/if}
    {#if primary}
        <a
            href={primary.href}
            class="mt-8 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {primary.label}
        </a>
    {/if}
</section>
