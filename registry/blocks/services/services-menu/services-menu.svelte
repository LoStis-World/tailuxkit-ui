<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesMenuItem = {
        name: string;
        price: string;
        description?: string;
    };

    export type ServicesMenuCourse = {
        title: string;
        items: ServicesMenuItem[];
    };

    export type ServicesMenuProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        courses?: ServicesMenuCourse[];
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'Order what you need',
        description = 'Every service has a fixed starting price. Combine them as you like.',
        courses = [
            {
                title: 'Before',
                items: [
                    {
                        name: 'Workshop day',
                        price: 'from €1,800',
                        description:
                            'One day with your team to agree what the site is for.',
                    },
                    {
                        name: 'Content plan',
                        price: 'from €2,400',
                        description: 'Every page, its goal and who writes it.',
                    },
                ],
            },
            {
                title: 'During',
                items: [
                    {
                        name: 'Design',
                        price: 'from €6,500',
                        description:
                            'Layouts for every page type, tested on phones first.',
                    },
                    {
                        name: 'Build',
                        price: 'from €9,000',
                        description:
                            'A fast site on a CMS your team can edit alone.',
                    },
                    {
                        name: 'Photography',
                        price: 'from €1,200',
                        description:
                            'Half a day on site, edited the same week.',
                    },
                ],
            },
            {
                title: 'After',
                items: [
                    {
                        name: 'Care plan',
                        price: '€390 a month',
                        description:
                            'Updates, backups and two hours of changes.',
                    },
                    {
                        name: 'Six-week review',
                        price: 'included',
                        description:
                            'We look at the numbers with you and fix what they show.',
                    },
                ],
            },
        ],
        note = 'Prices exclude VAT. A written quote follows every first call.',
        class: className,
        ...restProps
    }: ServicesMenuProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="services-menu"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="rounded-[calc(var(--radius)*4)] border bg-card px-6 py-12 text-card-foreground sm:px-12 sm:py-16"
    >
        <div class="mx-auto max-w-2xl text-center">
            {#if eyebrow}
                <p
                    class="mb-4 text-sm font-medium tracking-[0.2em] text-primary uppercase"
                >
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>

        <div class="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {#each courses as course (course.title)}
                <div data-tlxk="services-menu-course">
                    <Heading
                        as="h3"
                        class="mb-6 text-center text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase"
                    >
                        {course.title}
                    </Heading>
                    <dl class="space-y-6">
                        {#each course.items as item (item.name)}
                            <div class="flex flex-wrap items-baseline gap-x-2">
                                <dt
                                    class="flex min-w-0 flex-1 items-baseline gap-2 font-heading text-lg font-medium after:min-w-6 after:flex-1 after:translate-y-[-0.3em] after:border-b-2 after:border-dotted after:border-foreground/25 after:content-['']"
                                >
                                    {item.name}
                                </dt>
                                <dd class="font-medium tabular-nums">
                                    {item.price}
                                </dd>
                                {#if item.description}
                                    <dd
                                        class="mt-1 basis-full text-sm text-pretty text-muted-foreground"
                                    >
                                        {item.description}
                                    </dd>
                                {/if}
                            </div>
                        {/each}
                    </dl>
                </div>
            {/each}
        </div>

        {#if note}
            <p
                class="mt-14 border-t pt-6 text-center text-sm text-muted-foreground"
            >
                {note}
            </p>
        {/if}
    </div>
</section>
