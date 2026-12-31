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
    import { Button } from '@/components/ui/button';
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
        'mx-auto flex min-h-[70svh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center sm:px-6',
        className,
    )}
>
    <div
        aria-hidden="true"
        class="relative grid size-32 place-items-center rounded-full bg-muted"
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-16 text-foreground/30"
        >
            <path
                d="M2 8.8a15 15 0 0 1 20 0M5 12.6a10 10 0 0 1 14 0M8.5 16.4a5 5 0 0 1 7 0M12 20h.01"
            />
            <path
                d="M3 3l18 18"
                pathLength="100"
                stroke-dasharray="100"
                class="stroke-primary transition-[stroke-dashoffset] delay-300 duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:[stroke-dashoffset:100]"
            />
        </svg>
    </div>
    <Heading as="h1" class="mt-8 mb-0">{title}</Heading>
    {#if description}
        <p class="mt-4 text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    {#if checks.length}
        <div
            class="mt-10 w-full rounded-[calc(var(--radius)*2.5)] bg-muted p-6 text-start sm:p-8"
        >
            <Heading as="h2" class="mb-4 text-lg/snug font-semibold">
                {checksTitle}
            </Heading>
            <ul role="list" class="flex flex-col gap-3">
                {#each checks as check (check)}
                    <li
                        class="flex items-start gap-3 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-primary"
                    >
                        {check}
                    </li>
                {/each}
            </ul>
        </div>
    {/if}
    {#if primary}
        <Button
            size="lg"
            href={primary.href}
            class="mt-10 bg-primary text-primary-foreground hover:bg-primary/90"
        >
            {primary.label}
        </Button>
    {/if}
</section>
