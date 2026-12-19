<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamDepartmentsMember = {
        name: string;
        role: string;
        photo?: string;
    };

    export type TeamDepartmentsGroup = {
        name: string;
        description?: string;
        members: TeamDepartmentsMember[];
    };

    export type TeamDepartmentsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        departments?: TeamDepartmentsGroup[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Team',
        title = 'Three small teams, one app',
        description = 'Every team owns one part of the app from start to finish.',
        departments = [
            {
                name: 'Plant science',
                description:
                    'Care plans, watering rules and the plant library.',
                members: [
                    { name: 'Aiko Tanaka', role: 'Botanist' },
                    { name: 'Lena Fischer', role: 'Plant librarian' },
                    { name: 'Kofi Mensah', role: 'Soil and light' },
                ],
            },
            {
                name: 'App',
                description:
                    'Everything you tap, from reminders to the camera.',
                members: [
                    { name: 'Tomás Reyes', role: 'Lead engineer' },
                    { name: 'Priya Nair', role: 'Product designer' },
                    { name: 'Sam Okafor', role: 'Mobile engineer' },
                    { name: 'Ines Sato', role: 'Design engineer' },
                ],
            },
            {
                name: 'Care',
                description: 'Answers questions and turns them into fixes.',
                members: [
                    { name: 'Jonas Weber', role: 'Support lead' },
                    { name: 'Mara Lindqvist', role: 'Founder' },
                ],
            },
        ],
        class: className,
        ...restProps
    }: TeamDepartmentsProps = $props();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .map((part) => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    }
</script>

<section
    bind:this={ref}
    data-tlxk="team-departments"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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

    <div class="flex flex-col">
        {#each departments as department (department.name)}
            <div
                data-tlxk="team-departments-group"
                class="grid gap-6 border-t py-8 md:grid-cols-[16rem_1fr] md:gap-10"
            >
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 flex items-baseline gap-2 text-xl font-semibold tracking-tight"
                    >
                        {department.name}
                        <span class="text-xs font-normal text-muted-foreground">
                            {department.members.length}
                        </span>
                    </Heading>
                    {#if department.description}
                        <p
                            class="mt-2 text-sm text-pretty text-muted-foreground"
                        >
                            {department.description}
                        </p>
                    {/if}
                </div>
                <ul
                    role="list"
                    class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {#each department.members as member, i (member.name)}
                        <li
                            class="flex items-center gap-3 rounded-full border bg-card py-1.5 ps-1.5 pe-4"
                        >
                            {#if member.photo}
                                <img
                                    src={member.photo}
                                    alt=""
                                    loading="lazy"
                                    class="size-10 shrink-0 rounded-full object-cover"
                                />
                            {:else}
                                <span
                                    aria-hidden="true"
                                    class={cn(
                                        'grid size-10 shrink-0 place-items-center rounded-full text-xs font-semibold text-foreground/60',
                                        tints[i % tints.length],
                                    )}
                                >
                                    {initials(member.name)}
                                </span>
                            {/if}
                            <span class="min-w-0">
                                <span
                                    class="block truncate text-sm font-medium"
                                >
                                    {member.name}
                                </span>
                                <span
                                    class="block truncate text-xs text-muted-foreground"
                                >
                                    {member.role}
                                </span>
                            </span>
                        </li>
                    {/each}
                </ul>
            </div>
        {/each}
    </div>
</section>
