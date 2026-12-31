<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamRosterMember = {
        name: string;
        role: string;
        photo?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
        <Picture
            box={4 / 5}
            sizes={(zoom) =>
                `(min-width: 64rem) ${zoom * 22}rem, ${zoom * 3}rem`}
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
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        role="list"
        class="group/list relative lg:min-h-[27.5rem] lg:pe-[26rem]"
    >
        {#each members as member, i (member.name)}
            <li
                data-tlxk="team-roster-item"
                class="group/item flex items-center gap-4 border-b py-6 first:border-t has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:py-7"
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
                        class="mb-0 text-2xl font-semibold tracking-tight transition-colors duration-500 sm:text-3xl lg:group-hover/list:text-foreground/45 lg:group-hover/item:text-foreground!"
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
                    <p class="text-muted-foreground">{member.role}</p>
                </div>
                <div
                    aria-hidden="true"
                    class={cn(
                        'pointer-events-none absolute top-0 right-0 hidden w-[22rem] overflow-clip rounded-[calc(var(--radius)*2.5)] [clip-path:inset(100%_0_0_0_round_calc(var(--radius)*2.5))] transition-[clip-path] delay-700 duration-0 lg:block group-hover/item:z-2 group-hover/item:[clip-path:inset(0_round_calc(var(--radius)*2.5))] group-hover/item:delay-0 group-hover/item:duration-700 group-hover/item:ease-[cubic-bezier(0.22,1,0.36,1)] group-has-focus-visible/item:z-2 group-has-focus-visible/item:[clip-path:inset(0_round_calc(var(--radius)*2.5))] group-has-focus-visible/item:delay-0 group-has-focus-visible/item:duration-700 group-has-focus-visible/item:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                        i === 0 &&
                            '[clip-path:inset(0_round_calc(var(--radius)*2.5))]',
                    )}
                >
                    {@render portrait(member, i, 'aspect-4/5 w-full text-6xl')}
                </div>
            </li>
        {/each}
    </ul>
</section>
