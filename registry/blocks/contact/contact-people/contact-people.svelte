<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactPeoplePerson = {
        name: string;
        role: string;
        topics: string;
        email: string;
        phone?: string;
        photo?: string;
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

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];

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
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <ul role="list" class="grid gap-4 md:grid-cols-3">
        {#each people as person, i (person.email)}
            <li
                data-tlxk="contact-people-person"
                class="flex flex-col rounded-[calc(var(--radius)*2.5)] border bg-card p-6"
            >
                <div class="flex items-center gap-4">
                    {#if person.photo}
                        <img
                            src={person.photo}
                            alt=""
                            loading="lazy"
                            class="size-14 rounded-full object-cover"
                        />
                    {:else}
                        <span
                            aria-hidden="true"
                            class={cn(
                                'grid size-14 shrink-0 place-items-center rounded-full text-sm font-semibold text-foreground/60',
                                tints[i % tints.length],
                            )}
                        >
                            {initials(person.name)}
                        </span>
                    {/if}
                    <div class="min-w-0">
                        <Heading
                            as="h3"
                            class="mb-0 text-lg font-semibold tracking-tight"
                        >
                            {person.name}
                        </Heading>
                        <p class="text-sm text-muted-foreground">
                            {person.role}
                        </p>
                    </div>
                </div>
                <p class="mt-5 mb-6 text-pretty">{person.topics}</p>
                <div class="mt-auto flex flex-col gap-2 border-t pt-4 text-sm">
                    <a
                        href="mailto:{person.email}"
                        class="w-fit rounded-sm font-medium break-all underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {person.email}
                    </a>
                    {#if person.phone}
                        <a
                            href="tel:{person.phone.replace(/\s+/g, '')}"
                            class="w-fit rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {person.phone}
                        </a>
                    {/if}
                </div>
            </li>
        {/each}
    </ul>
</section>
