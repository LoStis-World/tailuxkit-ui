<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScheduleProgramSession = {
        from: string;
        to: string;
        title: string;
        room?: string;
        speaker?: string;
        description?: string;
        href?: string;
    };

    export type ScheduleProgramProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        sessions?: ScheduleProgramSession[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Saturday, May 9',
        title = 'Open wall day, hour by hour',
        description = 'Free for everyone, shoes included. Walk in and out as you like.',
        sessions = [
            {
                from: '10:00',
                to: '10:30',
                title: 'Doors, coffee and shoe rental',
            },
            {
                from: '10:30',
                to: '11:30',
                title: 'First time on a rope',
                room: 'Main wall',
                speaker: 'Ida Moen',
                description: 'Twelve places, so be early.',
            },
            {
                from: '10:30',
                to: '12:30',
                title: 'Kids climb free',
                room: 'Boulder hall',
                speaker: 'Noor Haddad',
                description: 'Ages 5 to 13, parents stay on the mat.',
            },
            {
                from: '10:30',
                to: '11:15',
                title: 'How a route is set',
                room: 'Workshop',
                speaker: 'Amir Sand',
            },
            {
                from: '11:30',
                to: '12:30',
                title: 'Falling without fear',
                room: 'Main wall',
                speaker: 'Tess Arden',
            },
            {
                from: '11:15',
                to: '12:30',
                title: 'Repair your old shoes',
                room: 'Workshop',
                speaker: 'Jon Lie',
                description: 'Bring a pair, take it home resoled.',
            },
            { from: '12:30', to: '13:15', title: 'Lunch in the yard' },
            {
                from: '13:15',
                to: '15:00',
                title: 'Speed final',
                room: 'Main wall',
                description: 'Two lanes, fifteen metres, one bell.',
            },
            {
                from: '13:15',
                to: '14:15',
                title: 'Balance for beginners',
                room: 'Boulder hall',
                speaker: 'Tess Arden',
            },
            {
                from: '13:15',
                to: '15:00',
                title: 'Knots you will use',
                room: 'Workshop',
                speaker: 'Ida Moen',
            },
        ],
        class: className,
        ...restProps
    }: ScheduleProgramProps = $props();

    const rooms = $derived([
        ...new Set(sessions.flatMap(({ room }) => room || [])),
    ]);
    const times = $derived(
        [...new Set(sessions.flatMap(({ from, to }) => [from, to]))].sort(),
    );

    const line = (time: string) => times.indexOf(time) + 2;
</script>

<section
    bind:this={ref}
    data-tlxk="schedule-program"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        style:--rooms={Math.max(rooms.length, 1)}
        style:--slots={Math.max(times.length - 1, 1)}
        class="relative mt-12 md:grid md:grid-cols-[3.5rem_repeat(var(--rooms),minmax(0,1fr))] md:grid-rows-[auto_repeat(var(--slots),minmax(3.25rem,auto))_auto] md:gap-x-2"
    >
        {#each rooms as room, i (room)}
            <p
                aria-hidden="true"
                style:grid-column={i + 2}
                class="row-start-1 pb-4 text-sm font-semibold max-md:hidden"
            >
                {room}
            </p>
        {/each}
        {#each times as time (time)}
            <p
                aria-hidden="true"
                style:grid-row={line(time)}
                class="col-span-full col-start-1 h-0 border-t border-dashed text-xs text-muted-foreground tabular-nums max-md:hidden"
            >
                <span class="relative -top-2 inline-block bg-background pe-2">
                    {time}
                </span>
            </p>
        {/each}
        <ol class="max-md:border-t md:contents">
            {#each sessions.toSorted( (a, b) => a.from.localeCompare(b.from) ) as session, i (i)}
                {const column = $derived(rooms.indexOf(session.room ?? ''))}
                <li
                    data-tlxk="schedule-program-session"
                    data-shared={column < 0 ? '' : undefined}
                    style:--row="{line(session.from)} / {Math.max(
                        line(session.to),
                        line(session.from) + 1,
                    )}"
                    style:--column={column < 0 ? '2 / -1' : column + 2}
                    class={cn(
                        'relative max-md:grid max-md:grid-cols-[3.5rem_1fr] max-md:gap-x-4 max-md:border-b max-md:py-4 md:z-1 md:[grid-column:var(--column)] md:[grid-row:var(--row)] md:my-0.5 md:rounded-[calc(var(--radius)*1.4)] md:border md:bg-card md:p-4 md:data-shared:flex md:data-shared:flex-wrap md:data-shared:items-center md:data-shared:gap-x-4 md:data-shared:border-transparent md:data-shared:bg-muted md:data-shared:py-2',
                        session.href &&
                            'has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50 md:hover:border-foreground/40',
                    )}
                >
                    <p
                        class="text-sm text-muted-foreground tabular-nums md:text-xs"
                    >
                        {session.from}<span class="max-md:block">
                            <span aria-hidden="true" class="max-md:hidden">
                                –
                            </span><span class="sr-only"> to </span>{session.to}
                        </span>
                    </p>
                    <div class="min-w-0">
                        <Heading
                            as="h3"
                            class="mb-0 text-base/snug font-semibold text-pretty md:mt-1 md:in-data-shared:mt-0"
                        >
                            {#if session.href}
                                <a
                                    href={session.href}
                                    class="outline-none after:absolute after:inset-0"
                                >
                                    {session.title}
                                </a>
                            {:else}
                                {session.title}
                            {/if}
                        </Heading>
                        {#if session.room || session.speaker}
                            <p class="mt-1 text-sm text-muted-foreground">
                                {#if session.room}<span class="md:sr-only">
                                        {session.room}{session.speaker
                                            ? ', '
                                            : ''}
                                    </span>{/if}{session.speaker}
                            </p>
                        {/if}
                        {#if session.description}
                            <p class="mt-2 text-sm text-pretty">
                                {session.description}
                            </p>
                        {/if}
                    </div>
                </li>
            {/each}
        </ol>
    </div>
</section>
