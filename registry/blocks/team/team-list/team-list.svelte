<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamLink = { label: string; href: string };

    export type TeamPerson = {
        name: string;
        role: string;
        photo?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[2fr_3fr] lg:gap-16',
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
    </div>

    <ul role="list" class="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {#each people as person, i (person.name)}
            <li class="flex items-center gap-4">
                {#if media}
                    <div
                        class="size-18 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {@render media(person, i)}
                    </div>
                {:else if person.photo}
                    <Picture
                        sizes="4.5rem"
                        src={person.photo}
                        alt=""
                        loading="lazy"
                        class="size-18 shrink-0 rounded-full object-cover"
                    />
                {:else}
                    <span
                        aria-hidden="true"
                        class="grid size-18 shrink-0 place-items-center rounded-full bg-muted font-medium text-muted-foreground"
                    >
                        {initials(person.name)}
                    </span>
                {/if}
                <div>
                    <p class="font-semibold">{person.name}</p>
                    <p class="text-muted-foreground">{person.role}</p>
                </div>
            </li>
        {/each}
        {#if link}
            <li data-tlxk="team-list-open" class="flex">
                <a
                    href={link.href}
                    class="group/open flex items-center gap-4 rounded-full pe-6 font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    <span
                        aria-hidden="true"
                        class="grid size-18 shrink-0 place-items-center rounded-full border-2 border-dashed border-foreground/25 text-muted-foreground transition-colors duration-500 group-hover/open:border-solid group-hover/open:border-primary group-hover/open:bg-primary group-hover/open:text-primary-foreground motion-reduce:transition-none"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.75"
                            stroke-linecap="round"
                            class="size-6 transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/open:rotate-90 motion-reduce:transition-none"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </span>
                    {link.label}
                </a>
            </li>
        {/if}
    </ul>
</section>
