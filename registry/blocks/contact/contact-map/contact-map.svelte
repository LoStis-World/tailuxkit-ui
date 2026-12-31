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
    import { buttonVariants } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Visit us',
        title = 'Drop by the studio',
        place = 'Harbor Street 12',
        address = [
            'Harbor Street 12',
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

    const buildings = [
        'M-560-460h190v196h-190z',
        'M-316-460h152v196h-152z',
        'M-136-460h174v196h-174z',
        'M82-460h154v324h-154z',
        'M264-460h152v196h-152z',
        'M444-460h200v356h-200z',
        'M-560-236h216v132h-216z',
        'M-316-236h70v132h-70z',
        'M-218-236h54v132h-54z',
        'M-136-236h174v132h-174z',
        'M82-108h70v156h-70z',
        'M180-108h56v156h-56z',
        'M264-236h152v132h-152z',
        'M-560-76h216v124h-216z',
        'M-316-76h152v124h-152z',
        'M264-76h152v124h-152z',
        'M444-76h200v124h-200z',
        'M-560 92h216v124h-216z',
        'M-316 92h152v124h-152z',
        'M264 92h66v124h-66z',
        'M358 92h58v124h-58z',
        'M444 92h200v368h-200z',
        'M-560 244h216v216h-216z',
        'M-316 244h152v216h-152z',
        'M-136 244h174v216h-174z',
        'M82 244h154v216h-154z',
        'M264 244h152v216h-152z',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="contact-map"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16"
    >
        <div class="flex flex-col">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            <address class="mt-6 grid gap-8 not-italic">
                <p>
                    {#each address as line, i (i)}
                        <span class={cn('block', i === 0 && 'font-medium')}>
                            {line}
                        </span>
                    {/each}
                </p>
                {#if hours.length}
                    <div>
                        <p class="font-medium">
                            {hoursLabel}
                        </p>
                        <dl
                            class="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-muted-foreground"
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
                            class="rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {phone}
                        </a>
                    </p>
                {/if}
            </address>
            {#if directions}
                <a
                    href={directions.href}
                    class={cn(
                        buttonVariants({ size: 'lg' }),
                        'mt-10 self-start lg:mt-auto',
                    )}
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
                        class="-me-[0.29rem] size-4"
                    >
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </a>
            {/if}
        </div>
        <div
            aria-hidden="true"
            data-tlxk="contact-map-map"
            class="relative h-96 overflow-clip rounded-[calc(var(--radius)*2.5)] bg-muted sm:h-120"
        >
            <svg
                viewBox="-400 -300 800 600"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                stroke-linejoin="round"
                class="view-progress size-full [--view-progress-range:entry_50%_entry_calc(100%+3rem)]"
            >
                <g transform="rotate(-9)">
                    <path
                        d={buildings.join('')}
                        stroke-width="10"
                        class="fill-[color-mix(in_oklab,var(--muted),var(--foreground)_9%)] stroke-[color-mix(in_oklab,var(--muted),var(--foreground)_9%)]"
                    />
                    <path
                        d="M-600-10C-440-40-300-200-230-480"
                        stroke-width="92"
                        class="stroke-muted"
                    />
                    <path
                        d="M-600-10C-440-40-300-200-230-480"
                        stroke-width="64"
                        class="stroke-[color-mix(in_oklab,var(--muted),var(--foreground)_4%)]"
                    />
                    <path
                        d="M-136 92h372v124h-372z"
                        stroke-width="10"
                        class="fill-[color-mix(in_oklab,var(--muted),var(--primary)_12%)] stroke-[color-mix(in_oklab,var(--muted),var(--primary)_12%)]"
                    />
                    <path
                        d="M-136-76h174v124h-174z"
                        stroke-width="10"
                        class="fill-[color-mix(in_oklab,var(--muted),var(--primary)_32%)] stroke-[color-mix(in_oklab,var(--muted),var(--primary)_32%)]"
                    />
                    <path
                        d="M250 480V96q0-26-26-26H26q-26 0-26-26V0"
                        pathLength="1"
                        stroke-width="7"
                        stroke-linecap="round"
                        class="stroke-primary [stroke-dasharray:1_1] [stroke-dashoffset:calc(1-var(--view-progress))]"
                    />
                </g>
            </svg>
            <p
                class="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-[calc(100%-0.75rem)] flex-col items-center gap-2 before:order-last before:size-6 before:rounded-full before:border-[6px] before:border-background before:bg-primary before:shadow-md"
            >
                <span
                    class="rounded-full bg-foreground px-4 py-1.5 font-medium whitespace-nowrap text-background"
                >
                    {place}
                </span>
            </p>
        </div>
    </div>
</section>
