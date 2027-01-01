<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardTask = {
        id: string;
        title: string;
        detail?: string;
        minutes: number;
        group: string;
    };

    export type DashboardTasksProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        tasks?: DashboardTask[];
        done?: string[];
        onchange?: (id: string, done: boolean) => void;
        leftLabel?: string;
        doneLabel?: string;
        countLabel?: (done: number, total: number) => string;
        formatTime?: (minutes: number) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Card from '@/components/ui/card';
    import { Checkbox } from '@/components/checkbox';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Open tasks',
        tasks = [
            {
                id: 'reminders',
                title: 'Call readers with overdue books',
                detail: 'Eight are more than two weeks late',
                minutes: 30,
                group: 'Left from yesterday',
            },
            {
                id: 'shelf',
                title: 'Fill the shelf for reservations',
                detail: '14 books are waiting in the back room',
                minutes: 20,
                group: 'Today',
            },
            {
                id: 'school',
                title: 'Prepare the visit of class 4b',
                detail: 'They arrive at 13:30',
                minutes: 45,
                group: 'Today',
            },
            {
                id: 'lamp',
                title: 'Order a lamp for the reading room',
                minutes: 10,
                group: 'Today',
            },
            {
                id: 'spring',
                title: 'Pick ten books for the spring table',
                minutes: 40,
                group: 'This week',
            },
        ],
        done = $bindable(['lamp']),
        onchange,
        leftLabel = 'left',
        doneLabel = 'Everything is done',
        countLabel = (done, total) => `${done} of ${total} done`,
        formatTime = (minutes) =>
            [
                minutes >= 60 && `${Math.floor(minutes / 60)} h`,
                minutes % 60 && `${minutes % 60} min`,
            ]
                .filter(Boolean)
                .join(' '),
        class: className,
        ...restProps
    }: DashboardTasksProps = $props();

    const uid = $props.id();

    const groups = $derived([...new Set(tasks.map(({ group }) => group))]);
    const left = $derived(
        tasks
            .filter(({ id }) => !done.includes(id))
            .reduce((total, { minutes }) => total + minutes, 0),
    );

    function toggle(id: string, on: boolean) {
        done = on ? [...done, id] : done.filter((entry) => entry !== id);
        onchange?.(id, on);
    }
</script>

<section
    bind:this={ref}
    data-tlxk="dashboard-tasks"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-3xl p-4 sm:p-6', className)}
>
    <Card.Root class="gap-0 text-base @2xl:[--card-spacing:--spacing(7)]">
        <Card.Header
            class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
        >
            <Heading as="h2" id="{uid}-title" class="mb-0 text-xl">
                {title}
            </Heading>
            <p
                aria-live="polite"
                class="text-sm text-muted-foreground tabular-nums"
            >
                {#if left}
                    <span
                        class="font-heading text-xl font-semibold tracking-tight text-foreground"
                    >
                        {formatTime(left)}
                    </span>
                    {leftLabel}
                {:else}
                    {doneLabel}
                {/if}
            </p>
        </Card.Header><Card.Content>
            <ul
                role="img"
                aria-label={countLabel(
                    tasks.filter(({ id }) => done.includes(id)).length,
                    tasks.length,
                )}
                class="mt-4 flex h-2.5 gap-0.5 overflow-clip rounded-full"
            >
                {#each tasks as task (task.id)}
                    <li
                        style:flex-grow={task.minutes}
                        data-done={done.includes(task.id) ? '' : undefined}
                        class="relative min-w-1 basis-0 bg-foreground/12 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-primary data-done:before:scale-x-100 motion-safe:before:transition-[scale] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                    ></li>
                {/each}
            </ul>

            {#each groups as group, g (group)}
                <section aria-labelledby="{uid}-group-{g}" class="mt-7">
                    <Heading
                        as="h3"
                        id="{uid}-group-{g}"
                        class="mb-1 font-sans text-sm font-medium tracking-normal text-muted-foreground"
                    >
                        {group}
                    </Heading>
                    <ul role="list" class="divide-y">
                        {#each tasks.filter((task) => task.group === group) as task (task.id)}
                            <li data-tlxk="dashboard-tasks-item">
                                <label
                                    class="group/task grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 py-3"
                                >
                                    <Checkbox
                                        class="mt-0.5"
                                        bind:checked={
                                            () => done.includes(task.id),
                                            (on) => toggle(task.id, on)
                                        }
                                    />
                                    <span
                                        class="transition-colors duration-300 group-has-checked/task:text-muted-foreground"
                                    >
                                        <span
                                            class="bg-linear-to-r from-current to-current bg-size-[0%_1px] bg-position-[0_55%] bg-no-repeat font-medium group-has-checked/task:bg-size-[100%_1px] motion-safe:transition-[background-size] motion-safe:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                                        >
                                            {task.title}
                                        </span>
                                        {#if task.detail}
                                            <span
                                                class="mt-0.5 block text-sm text-muted-foreground"
                                            >
                                                {task.detail}
                                            </span>
                                        {/if}
                                    </span>
                                    <span
                                        class="pt-0.5 text-sm text-muted-foreground tabular-nums"
                                    >
                                        {formatTime(task.minutes)}
                                    </span>
                                </label>
                            </li>
                        {/each}
                    </ul>
                </section>
            {/each}
        </Card.Content>
    </Card.Root>
</section>
