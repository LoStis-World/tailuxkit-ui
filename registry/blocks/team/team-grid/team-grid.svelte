<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamMember = {
        name: string;
        role: string;
        bio?: string;
        photo?: PictureSource;
    };

    export type TeamGridProps<T extends TeamMember = TeamMember> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            members?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends TeamMember = TeamMember">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
        'bg-foreground/10',
    ];

    const defaultMembers: TeamMember[] = [
        {
            name: 'Mara Lindqvist',
            role: 'Founder',
            bio: 'Ran a plant nursery for ten years and still names every cactus.',
        },
        {
            name: 'Tomás Reyes',
            role: 'Engineering',
            bio: 'Builds the parts you never see, like the weather sync.',
        },
        {
            name: 'Priya Nair',
            role: 'Design',
            bio: 'Makes sure every screen fits on a phone first.',
        },
        {
            name: 'Jonas Weber',
            role: 'Support',
            bio: 'Answers most emails before lunch, in four languages.',
        },
        {
            name: 'Aiko Tanaka',
            role: 'Finance',
            bio: 'Knows the tax rules of eleven countries by heart.',
        },
        {
            name: 'Sam Okafor',
            role: 'Growth',
            bio: 'Talks to customers every week and writes it all down.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Team',
        title = 'The people behind YourProject',
        description = 'A small team spread over three time zones, so someone is always awake when you need help.',
        members = defaultMembers as T[],
        media,
        class: className,
        ...restProps
    }: TeamGridProps<T> = $props();

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }
</script>

<section
    bind:this={ref}
    data-tlxk="team-grid"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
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

    <ul
        role="list"
        class="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16 lg:pb-16"
    >
        {#each members as member, i (member.name)}
            <li
                data-tlxk="team-grid-member"
                class="group/member lg:nth-[3n+2]:translate-y-16"
            >
                {#if media}
                    <div
                        class="aspect-4/5 w-full max-sm:aspect-square overflow-clip rounded-[calc(var(--radius)*2.5)] [&_img]:size-full [&_img]:object-cover [&_img]:transition-[scale] [&_img]:duration-700 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/member:[&_img]:scale-104 [&_picture]:contents"
                    >
                        {@render media(member, i)}
                    </div>
                {:else if member.photo}
                    <Picture
                        box={4 / 5}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 22}rem, (min-width: 64rem) ${zoom * 31}vw, (min-width: 40rem) ${zoom * 46}vw, ${zoom * 92}vw`}
                        src={member.photo}
                        alt=""
                        loading="lazy"
                        class="aspect-4/5 w-full max-sm:aspect-square rounded-[calc(var(--radius)*2.5)] object-cover"
                    />
                {:else}
                    <div
                        aria-hidden="true"
                        class={cn(
                            'grid aspect-4/5 w-full max-sm:aspect-square place-items-center rounded-[calc(var(--radius)*2.5)] font-heading text-5xl font-semibold text-foreground/70',
                            tints[i % tints.length],
                        )}
                    >
                        {initials(member.name)}
                    </div>
                {/if}
                <div
                    class="mt-5 flex flex-wrap items-baseline justify-between gap-x-4"
                >
                    <Heading as="h3" class="mb-0 text-lg/snug">
                        {member.name}
                    </Heading>
                    <p class="text-muted-foreground">{member.role}</p>
                </div>
                {#if member.bio}
                    <p class="mt-2 text-pretty text-muted-foreground">
                        {member.bio}
                    </p>
                {/if}
            </li>
        {/each}
    </ul>
</section>
