<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamLink = { label: string; href: string };

    export type TeamPerson = {
        name: string;
        role: string;
        photo?: string;
    };

    export type TeamListProps<T extends TeamPerson = TeamPerson> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            link?: TeamLink | null;
            people?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends TeamPerson = TeamPerson">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultPeople: TeamPerson[] = [
        { name: 'Mara Lindqvist', role: 'Founder' },
        { name: 'Tomás Reyes', role: 'Lead engineer' },
        { name: 'Priya Nair', role: 'Product designer' },
        { name: 'Jonas Weber', role: 'Customer support' },
        { name: 'Aiko Tanaka', role: 'Finance' },
        { name: 'Sam Okafor', role: 'Growth' },
        { name: 'Lena Fischer', role: 'Content' },
        { name: 'Kofi Mensah', role: 'Engineer' },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Team',
        title = 'Meet the team',
        description = 'Eight people who would rather build a calm tool than a busy one.',
        link = { label: "We're hiring", href: '#' },
        people = defaultPeople as T[],
        media,
        class: className,
        ...restProps
    }: TeamListProps<T> = $props();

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
    data-tlxk="team-list"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[2fr_3fr] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if link}
            <a
                href={link.href}
                class="mt-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                <span
                    aria-hidden="true"
                    class="size-2 rounded-full bg-primary motion-safe:animate-pulse"
                ></span>
                {link.label}
            </a>
        {/if}
    </div>

    <ul class="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {#each people as person, i (person.name)}
            <li class="flex items-center gap-4">
                {#if media}
                    <div
                        class="size-14 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {@render media(person, i)}
                    </div>
                {:else if person.photo}
                    <img
                        src={person.photo}
                        alt=""
                        loading="lazy"
                        class="size-14 shrink-0 rounded-full object-cover"
                    />
                {:else}
                    <span
                        aria-hidden="true"
                        class="grid size-14 shrink-0 place-items-center rounded-full bg-muted font-medium text-muted-foreground"
                    >
                        {initials(person.name)}
                    </span>
                {/if}
                <div>
                    <p class="font-medium">{person.name}</p>
                    <p class="text-sm text-muted-foreground">{person.role}</p>
                </div>
            </li>
        {/each}
    </ul>
</section>
