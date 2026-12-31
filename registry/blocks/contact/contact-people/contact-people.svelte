<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactPeoplePerson = {
        name: string;
        role: string;
        topics: string;
        email: string;
        phone?: string;
        photo?: PictureSource;
    };

    export type ContactPeopleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        people?: ContactPeoplePerson[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Talk to a person',
        title = 'Write to whoever fits',
        description = 'No inbox that nobody reads. Each of us answers our own mail.',
        people = [
            {
                name: 'Lena Fischer',
                role: 'New projects',
                topics: 'Budgets, timelines and whether we are a good fit.',
                email: 'lena@example.com',
                phone: '+1 555 0101',
            },
            {
                name: 'Kofi Mensah',
                role: 'Running projects',
                topics: 'Changes, files and anything about work in progress.',
                email: 'kofi@example.com',
                phone: '+1 555 0102',
            },
            {
                name: 'Ines Sato',
                role: 'Press and talks',
                topics: 'Interviews, speaking and pictures of our work.',
                email: 'ines@example.com',
            },
        ],
        class: className,
        ...restProps
    }: ContactPeopleProps = $props();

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
    data-tlxk="contact-people"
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
    <ul role="list" class="group/people grid gap-x-5 gap-y-12 md:grid-cols-3">
        {#each people as person, i (i)}
            <li
                data-tlxk="contact-people-person"
                class="flex gap-5 md:flex-col md:gap-6"
            >
                <div
                    aria-hidden="true"
                    class="grid aspect-4/5 min-h-0 w-28 shrink-0 grid-rows-[minmax(0,1fr)] self-start place-items-center overflow-clip bg-muted rounded-[calc(var(--radius)*2)] font-heading text-4xl font-semibold text-foreground/40 transition-opacity duration-500 group-has-[li:hover,a:focus-visible]/people:not-in-[li:hover,li:focus-within]:opacity-50 md:w-full md:rounded-[calc(var(--radius)*2.5)] md:text-7xl"
                >
                    {#if person.photo}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 22.25}rem, ${zoom * 31}vw`}
                            src={person.photo}
                            alt=""
                            loading="lazy"
                            class="size-full object-cover"
                        />
                    {:else}
                        {initials(person.name)}
                    {/if}
                </div>
                <div class="flex min-w-0 flex-1 flex-col">
                    <Heading as="h3" class="mb-0 text-xl/snug">
                        {person.role}
                    </Heading>
                    <p class="text-muted-foreground">{person.name}</p>
                    <p class="mt-3 text-pretty md:min-h-[2lh]">
                        {person.topics}
                    </p>
                    <div class="mt-4 flex flex-col gap-1">
                        <a
                            href="mailto:{person.email}"
                            class="w-fit rounded-sm font-medium [overflow-wrap:anywhere] text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {person.email}
                        </a>
                        {#if person.phone}
                            <a
                                href="tel:{person.phone.replace(/[^\d+]/g, '')}"
                                class="w-fit rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {person.phone}
                            </a>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
