<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactMapProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        place?: string;
        address?: string[];
        hours?: { days: string; time: string }[];
        hoursLabel?: string;
        phone?: string;
        directions?: { label: string; href: string };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Visit us',
        title = 'Drop by the workshop',
        place = 'Harbour Street 12',
        address = [
            'Harbour Street 12',
            '2nd floor, door on the left',
            '1004 Northport',
        ],
        hours = [
            { days: 'Monday to Friday', time: '8:00 to 18:00' },
            { days: 'Saturday', time: '10:00 to 14:00' },
        ],
        hoursLabel = 'Opening hours',
        phone = '+00 123 456 789',
        directions = { label: 'Get directions', href: '#' },
        class: className,
        ...restProps
    }: ContactMapProps = $props();

    const block =
        'absolute rounded-md bg-[oklch(0.9_0_0)] dark:bg-[oklch(0.3_0_0)]';
</script>

<section
    bind:this={ref}
    data-tlxk="contact-map"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid overflow-clip rounded-[calc(var(--radius)*3)] border bg-card text-card-foreground lg:grid-cols-[2fr_3fr]"
    >
        <div class="p-8 sm:p-10">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            <address class="mt-8 grid gap-6 not-italic">
                <p>
                    {#each address as line, i (i)}
                        <span class={cn('block', i === 0 && 'font-semibold')}>
                            {line}
                        </span>
                    {/each}
                </p>
                {#if hours.length}
                    <div>
                        <p class="text-sm font-medium text-muted-foreground">
                            {hoursLabel}
                        </p>
                        <dl
                            class="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm"
                        >
                            {#each hours as row (row.days)}
                                <dt>{row.days}</dt>
                                <dd class="tabular-nums">{row.time}</dd>
                            {/each}
                        </dl>
                    </div>
                {/if}
                {#if phone}
                    <p>
                        <a
                            href="tel:{phone.replace(/[^+\d]/g, '')}"
                            class="font-medium underline-offset-4 hover:underline"
                        >
                            {phone}
                        </a>
                    </p>
                {/if}
            </address>
            {#if directions}
                <a
                    href={directions.href}
                    class="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                    {directions.label}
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
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </a>
            {/if}
        </div>
        <div
            aria-hidden="true"
            data-tlxk="contact-map-map"
            class="relative min-h-80 overflow-clip bg-[oklch(0.95_0_0)] dark:bg-[oklch(0.24_0_0)]"
        >
            <span class="{block} top-[6%] left-[4%] h-[30%] w-[26%]"></span>
            <span class="{block} top-[6%] left-[34%] h-[18%] w-[30%]"></span>
            <span class="{block} top-[28%] left-[34%] h-[26%] w-[14%]"></span>
            <span class="{block} top-[6%] left-[68%] h-[40%] w-[28%]"></span>
            <span class="{block} top-[42%] left-[4%] h-[24%] w-[26%]"></span>
            <span class="{block} top-[58%] left-[34%] h-[36%] w-[30%]"></span>
            <span class="{block} top-[52%] left-[68%] h-[42%] w-[28%]"></span>
            <span class="{block} top-[72%] left-[4%] h-[22%] w-[26%]"></span>
            <span
                class="absolute top-[28%] left-[52%] h-[26%] w-[12%] rounded-md bg-primary/15"
            ></span>
            <span
                class="absolute top-[41%] left-[58%] flex -translate-x-1/2 -translate-y-full flex-col items-center"
            >
                <span
                    class="rounded-full bg-foreground px-3 py-1 text-xs font-medium whitespace-nowrap text-background shadow-md"
                >
                    {place}
                </span>
                <span
                    class="mt-1 size-4 rounded-full border-4 border-background bg-primary shadow"
                ></span>
            </span>
        </div>
    </div>
</section>
