<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamRosterMember = {
        name: string;
        role: string;
        photo?: string;
        href?: string;
    };

    export type TeamRosterProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        members?: TeamRosterMember[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The people',
        title = 'Who looks after your plants',
        description = 'Point at a name to meet the person behind it.',
        members = [
            { name: 'Mara Lindqvist', role: 'Founder', href: '#' },
            { name: 'Tomás Reyes', role: 'Engineering', href: '#' },
            { name: 'Priya Nair', role: 'Design', href: '#' },
            { name: 'Jonas Weber', role: 'Support', href: '#' },
            { name: 'Aiko Tanaka', role: 'Plant science', href: '#' },
        ],
        class: className,
        ...restProps
    }: TeamRosterProps = $props();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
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

{#snippet portrait(member: TeamRosterMember, i: number, size: string)}
    {#if member.photo}
        <img
            src={member.photo}
            alt=""
            loading="lazy"
            class={cn('object-cover', size)}
        />
    {:else}
        <span
            class={cn(
                'grid place-items-center font-semibold text-foreground/50',
                tints[i % tints.length],
                size,
            )}
        >
            {initials(member.name)}
        </span>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="team-roster"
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

    <ul
        role="list"
        class="group/list relative border-t lg:min-h-[28rem] lg:pe-[24rem]"
    >
        {#each members as member, i (member.name)}
            <li
                data-tlxk="team-roster-item"
                class="group/item flex items-center gap-4 border-b py-5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:py-6"
            >
                <span aria-hidden="true" class="shrink-0 lg:hidden">
                    {@render portrait(
                        member,
                        i,
                        'size-12 rounded-full text-sm',
                    )}
                </span>
                <div
                    class="relative flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
                >
                    <Heading
                        as="h3"
                        class="mb-0 text-2xl font-semibold tracking-tight transition-colors sm:text-4xl lg:group-hover/list:text-foreground/35 lg:group-hover/item:text-foreground!"
                    >
                        {#if member.href}
                            <a
                                href={member.href}
                                class="outline-none after:absolute after:inset-0"
                            >
                                {member.name}
                            </a>
                        {:else}
                            {member.name}
                        {/if}
                    </Heading>
                    <p class="text-sm text-muted-foreground">{member.role}</p>
                </div>
                <div
                    aria-hidden="true"
                    class={cn(
                        'pointer-events-none absolute top-0 right-0 hidden w-[22rem] overflow-clip rounded-[calc(var(--radius)*2)] opacity-0 transition-opacity duration-300 lg:block group-hover/item:opacity-100 group-has-focus-visible/item:opacity-100',
                        i === 0 &&
                            'group-not-has-[li:hover]/list:group-not-has-[:focus-visible]/list:opacity-100',
                    )}
                >
                    {@render portrait(member, i, 'aspect-4/5 w-full text-6xl')}
                </div>
            </li>
        {/each}
    </ul>
</section>
