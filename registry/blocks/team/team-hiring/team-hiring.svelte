<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamHiringRole = {
        title: string;
        team: string;
        place: string;
        href: string;
    };

    export type TeamHiringFact = { value: string; label: string };

    export type TeamHiringProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        people?: string[];
        facts?: TeamHiringFact[];
        rolesTitle?: string;
        roles?: TeamHiringRole[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Careers',
        title = 'Grow something with us',
        description = 'We are a small team that works from four countries and meets twice a year in a greenhouse.',
        people = ['ML', 'TR', 'PN', 'JW', 'AT', 'SO', 'LF', 'KM'],
        facts = [
            { value: '14', label: 'people' },
            { value: '4', label: 'countries' },
            { value: '2×', label: 'meet-ups a year' },
        ],
        rolesTitle = 'Open roles',
        roles = [
            {
                title: 'Senior mobile engineer',
                team: 'App',
                place: 'Remote, Europe',
                href: '#',
            },
            {
                title: 'Plant scientist',
                team: 'Plant science',
                place: 'Utrecht or remote',
                href: '#',
            },
            {
                title: 'Support specialist, Spanish',
                team: 'Care',
                place: 'Remote, Spain',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: TeamHiringProps = $props();

    const tints = ['bg-neutral-300', 'bg-neutral-400', 'bg-neutral-200'];
</script>

<section
    bind:this={ref}
    data-tlxk="team-hiring"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}

        {#if people.length}
            <div aria-hidden="true" class="mt-8 flex -space-x-2">
                {#each people as person, i (i)}
                    <span
                        class={cn(
                            'grid size-11 place-items-center rounded-full text-xs leading-none font-semibold text-neutral-900 ring-3 ring-background',
                            tints[i % tints.length],
                        )}
                    >
                        {person}
                    </span>
                {/each}
            </div>
        {/if}

        {#if facts.length}
            <dl class="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                {#each facts as fact (fact.label)}
                    <div class="flex flex-col-reverse">
                        <dt class="text-muted-foreground">
                            {fact.label}
                        </dt>
                        <dd
                            class="font-heading text-3xl font-semibold tracking-tight tabular-nums"
                        >
                            {fact.value}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>

    <div>
        <Heading
            as="h3"
            class="mb-5 flex items-center gap-2 text-lg font-semibold"
        >
            {rolesTitle}
            <span
                class="font-sans text-base font-normal text-muted-foreground tabular-nums"
            >
                {roles.length}
            </span>
        </Heading>
        <ul role="list" class="grid gap-3">
            {#each roles as role (role.title)}
                <li
                    data-tlxk="team-hiring-role"
                    class="group/role relative isolate flex items-center gap-4 overflow-clip rounded-[calc(var(--radius)*2)] bg-muted p-6 transition-colors duration-500 before:absolute before:inset-0 before:-z-1 before:bg-primary before:transition-[clip-path] before:duration-700 before:ease-[cubic-bezier(0.22,1,0.36,1)] before:[clip-path:circle(0_at_calc(100%-2.75rem)_50%)] hover:text-primary-foreground hover:before:[clip-path:circle(160%_at_calc(100%-2.75rem)_50%)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none motion-reduce:before:transition-none"
                >
                    <div class="min-w-0 flex-1">
                        <a
                            href={role.href}
                            class="font-semibold outline-none after:absolute after:inset-0"
                        >
                            {role.title}
                        </a>
                        <p
                            class="mt-1 text-muted-foreground transition-colors duration-500 group-hover/role:text-primary-foreground motion-reduce:transition-none"
                        >
                            {role.team} · {role.place}
                        </p>
                    </div>
                    <span
                        aria-hidden="true"
                        class="grid size-10 shrink-0 place-items-center rounded-full bg-background text-foreground"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-4 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/role:translate-x-0.5 motion-reduce:transition-none"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </span>
                </li>
            {/each}
        </ul>
    </div>
</section>
