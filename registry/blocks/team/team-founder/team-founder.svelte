<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamFounderPerson = {
        name: string;
        photo?: string;
    };

    export type TeamFounderLink = { label: string; href: string };

    export type TeamFounderProps<
        T extends TeamFounderPerson = TeamFounderPerson,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        quote?: string;
        name?: string;
        role?: string;
        photo?: string;
        portrait?: Snippet;
        team?: T[];
        media?: Snippet<[item: T, index: number]>;
        teamLabel?: string;
        link?: TeamFounderLink | null;
    };
</script>

<script lang="ts" generics="T extends TeamFounderPerson = TeamFounderPerson">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Why YourProject exists',
        quote = 'I ran a plant nursery for ten years and watched customers lose the same plants every summer. We built YourProject so nobody has to guess when to water again.',
        name = 'Mara Lindqvist',
        role = 'Founder',
        photo,
        portrait,
        team = [
            { name: 'Tomás Reyes' },
            { name: 'Priya Nair' },
            { name: 'Jonas Weber' },
            { name: 'Aiko Tanaka' },
            { name: 'Sam Okafor' },
            { name: 'Lena Fischer' },
        ] as T[],
        teamLabel = 'and the team that builds YourProject',
        link = { label: 'Meet everyone', href: '#' },
        media,
        class: className,
        ...restProps
    }: TeamFounderProps<T> = $props();

    function initials(person: string): string {
        return person
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }
</script>

<section
    bind:this={ref}
    data-tlxk="team-founder"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16',
        className,
    )}
>
    {#if portrait}
        <div
            class="aspect-4/5 w-full overflow-clip rounded-[calc(var(--radius)*2.5)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {@render portrait()}
        </div>
    {:else if photo}
        <img
            src={photo}
            alt=""
            loading="lazy"
            class="aspect-4/5 w-full rounded-[calc(var(--radius)*2.5)] object-cover"
        />
    {:else}
        <div
            aria-hidden="true"
            class="grid aspect-4/5 w-full place-items-center rounded-[calc(var(--radius)*2.5)] bg-foreground/10 font-heading text-7xl font-semibold text-foreground/60"
        >
            {initials(name)}
        </div>
    {/if}

    <div>
        {#if eyebrow}
            <Heading as="h2" class="mb-6 text-sm font-medium text-primary">
                {eyebrow}
            </Heading>
        {/if}
        <figure>
            <blockquote>
                <p
                    class="font-heading text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)]/[1.2] font-medium tracking-tight text-pretty"
                >
                    “{quote}”
                </p>
            </blockquote>
            <figcaption class="mt-6">
                <span class="block font-semibold">{name}</span>
                <span class="text-muted-foreground">{role}</span>
            </figcaption>
        </figure>

        {#if team.length > 0}
            <div class="mt-12 flex flex-wrap items-center gap-4 border-t pt-8">
                <ul role="list" class="flex -space-x-2">
                    {#each team as person, i (person.name)}
                        <li>
                            {#if media}
                                <div
                                    class="size-11 overflow-clip rounded-full ring-2 ring-background [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                                >
                                    {@render media(person, i)}
                                </div>
                            {:else if person.photo}
                                <img
                                    src={person.photo}
                                    alt={person.name}
                                    loading="lazy"
                                    class="size-11 rounded-full object-cover ring-2 ring-background"
                                />
                            {:else}
                                <span
                                    class="grid size-11 place-items-center rounded-full bg-muted text-sm font-medium text-muted-foreground ring-2 ring-background"
                                    title={person.name}
                                >
                                    <span aria-hidden="true">
                                        {initials(person.name)}
                                    </span>
                                    <span class="sr-only">{person.name}</span>
                                </span>
                            {/if}
                        </li>
                    {/each}
                </ul>
                <p class="text-sm text-muted-foreground">{teamLabel}</p>
                {#if link}
                    <a
                        href={link.href}
                        class="ml-auto inline-flex items-center gap-2 rounded-md text-sm font-medium text-[var(--primary-text,var(--primary))] underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {link.label}
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                {/if}
            </div>
        {/if}
    </div>
</section>
