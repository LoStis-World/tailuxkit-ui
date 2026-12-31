<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesNumbersLink = { label: string; href: string };

    export type ServicesNumbersItem = {
        title: string;
        description?: string;
        points?: string[];
        link?: ServicesNumbersLink;
    };

    export type ServicesNumbersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: ServicesNumbersItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How we work',
        title = 'Four stages, one team',
        description = 'You can book a single stage or all four. The same people stay with your project from the first call to the last fix.',
        items = [
            {
                title: 'Audit',
                description:
                    'We look at what you have before we suggest anything new.',
                points: [
                    'Speed and accessibility report',
                    'Interviews with your team',
                    'A ranked list of fixes',
                ],
                link: { label: 'What an audit covers', href: '#' },
            },
            {
                title: 'Design',
                description:
                    'Screens for every state, tested with people who use the product.',
                points: [
                    'Wireframes and prototypes',
                    'A small design system',
                    'Usability tests',
                ],
            },
            {
                title: 'Build',
                description:
                    'Front end and CMS, shipped in small steps you can review every week.',
                points: [
                    'Fast pages on real phones',
                    'Editing your team can manage',
                    'Launch without downtime',
                ],
            },
            {
                title: 'Care',
                description:
                    'After launch we stay on call and keep things up to date.',
                points: [
                    'Monthly updates',
                    'Fixes within one working day',
                    'A short report each quarter',
                ],
            },
        ],
        class: className,
        ...restProps
    }: ServicesNumbersProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="services-numbers"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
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

    <ol role="list" class="mt-12 md:mt-16">
        {#each items as item, i (item.title)}
            <li
                class="grid gap-x-12 border-t py-10 md:min-h-[32rem] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:py-14"
            >
                <div>
                    <span
                        aria-hidden="true"
                        class="block font-heading text-[clamp(5rem,2rem+14vw,15rem)]/[0.8] font-bold tracking-[-0.06em] text-primary tabular-nums md:sticky md:top-[max(6rem,15dvh)]"
                    >
                        {String(i + 1).padStart(2, '0')}
                    </span>
                </div>
                <div class="mt-6 md:mt-2">
                    <Heading as="h3" class="mb-0">
                        {item.title}
                    </Heading>
                    {#if item.description}
                        <p
                            class="mt-4 max-w-md text-pretty text-muted-foreground"
                        >
                            {item.description}
                        </p>
                    {/if}
                    {#if item.points?.length}
                        <ul role="list" class="mt-8 border-t">
                            {#each item.points as point (point)}
                                <li class="border-b py-3">{point}</li>
                            {/each}
                        </ul>
                    {/if}
                    {#if item.link}
                        <Button
                            size="lg"
                            href={item.link.href}
                            class="mt-8 w-fit bg-foreground text-background hover:bg-foreground/85"
                        >
                            {item.link.label}
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="-me-[0.2rem] size-4"
                            >
                                <path d="M5 12h14m-6-6 6 6-6 6" />
                            </svg>
                        </Button>
                    {/if}
                </div>
            </li>
        {/each}
    </ol>
</section>
