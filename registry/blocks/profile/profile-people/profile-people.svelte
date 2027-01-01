<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfilePerson = {
        handle: string;
        name: string;
        text?: string;
        href: string;
        picture?: PictureSource;
        followsYou?: boolean;
        followed?: boolean;
    };

    export type ProfilePeopleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        people?: ProfilePerson[];
        view?: 'followers' | 'following';
        avatar?: Snippet<[ProfilePerson, number]>;
        onfollow?: (person: ProfilePerson, followed: boolean) => void;
        labels?: {
            followers: string;
            following: string;
            search: string;
            follow: string;
            followed: string;
            followsYou: string;
            none: string;
        };
    };
</script>

<script lang="ts">
    import { filterTransition } from '@/lib/filter-transition.js';
    import { getInitials } from '@/lib/get-initials.js';
    import { cn } from '@/lib/utils.js';
    import { Badge } from '@/components/ui/badge';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        title = 'People around Runa',
        people = [
            {
                handle: 'adabrun',
                name: 'Ada Brun',
                text: 'Winter routes, always with a thermos',
                href: '#',
                followsYou: true,
                followed: true,
            },
            {
                handle: 'jonas.v',
                name: 'Jonas Vik',
                text: 'Takes the ferry and walks back',
                href: '#',
                followsYou: true,
            },
            {
                handle: 'mirasol',
                name: 'Mira Solberg',
                text: 'Draws maps of places without paths',
                href: '#',
                followed: true,
            },
            {
                handle: 'ottoeik',
                name: 'Otto Eik',
                text: 'Lighthouses, 31 so far',
                href: '#',
                followsYou: true,
                followed: true,
            },
            {
                handle: 'linnea',
                name: 'Linnea Dahl',
                text: 'Short walks with two small children',
                href: '#',
                followsYou: true,
            },
        ],
        view = $bindable('followers'),
        avatar,
        onfollow,
        labels = {
            followers: 'Followers',
            following: 'Following',
            search: 'Search by name',
            follow: 'Follow',
            followed: 'Following',
            followsYou: 'Follows you',
            none: 'Nobody here by that name.',
        },
        class: className,
        ...restProps
    }: ProfilePeopleProps = $props();

    const uid = $props.id();

    let followed = $derived(handlesOf(people));
    let kept = $derived(handlesOf(people));
    let query = $state('');
    let views = $state<HTMLFieldSetElement | null>(null);

    const wanted = $derived(query.trim().toLowerCase());
    const shown = $derived(
        people
            .filter(
                (person) =>
                    (view === 'followers'
                        ? person.followsYou
                        : kept.includes(person.handle)) &&
                    `${person.name} ${person.handle}`
                        .toLowerCase()
                        .includes(wanted),
            )
            .map(({ handle }) => handle),
    );

    function handlesOf(list: ProfilePerson[]) {
        return list
            .filter((person) => person.followed)
            .map(({ handle }) => handle);
    }

    function toggle(person: ProfilePerson) {
        const next = !followed.includes(person.handle);

        followed = next
            ? [...followed, person.handle]
            : followed.filter((handle) => handle !== person.handle);
        kept = [...new Set([...kept, ...followed])];
        onfollow?.(person, next);
    }

    function glide(list: HTMLElement) {
        return views ? filterTransition(views, list) : undefined;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="profile-people"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-3xl p-4 sm:p-6', className)}
>
    <Heading as="h2" id="{uid}-title" class="mb-0 text-2xl">{title}</Heading>

    <div class="mt-5 flex flex-wrap items-center gap-3">
        <SegmentedControl
            bind:ref={views}
            label={title}
            options={[
                {
                    value: 'followers',
                    label: `${labels.followers} ${people.filter((person) => person.followsYou).length}`,
                },
                {
                    value: 'following',
                    label: `${labels.following} ${followed.length}`,
                },
            ]}
            bind:value={
                () => view,
                (next) => {
                    kept = followed;
                    view = next as typeof view;
                }
            }
            class="tabular-nums"
        />
        <Input
            type="search"
            aria-label={labels.search}
            placeholder={labels.search}
            bind:value={query}
            class="min-w-40 flex-1"
        />
    </div>

    <ul role="list" {@attach glide} class="mt-4 -mx-3">
        {#each people as person, p (person.handle)}
            {const on = $derived(followed.includes(person.handle))}
            <li
                data-tlxk="profile-people-person"
                class={cn(
                    'relative flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-muted/60',
                    !shown.includes(person.handle) && 'hidden',
                )}
            >
                <span
                    aria-hidden="true"
                    class="grid size-12 shrink-0 place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] font-heading font-semibold text-black/60 dark:bg-[oklch(0.34_0_0)] dark:text-white/70 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {#if avatar}
                        {@render avatar(person, p)}
                    {:else if person.picture}
                        <Picture
                            src={person.picture}
                            alt=""
                            loading="lazy"
                            sizes="48px"
                            box={1}
                        />
                    {:else}
                        {getInitials(person.name)}
                    {/if}
                </span>
                <div class="min-w-0 flex-1">
                    <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <a
                            href={person.href}
                            class="truncate rounded-sm font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                        >
                            {person.name}
                        </a>
                        {#if person.followsYou && view === 'following'}
                            <Badge variant="secondary">
                                {labels.followsYou}
                            </Badge>
                        {/if}
                    </p>
                    <p class="truncate text-muted-foreground">
                        {person.text || `@${person.handle}`}
                    </p>
                </div>
                <Button
                    variant={on ? 'outline' : 'default'}
                    size="sm"
                    onclick={() => toggle(person)}
                    class="z-1 grid *:[grid-area:1/1]"
                >
                    <span class={cn(on && 'invisible')}>{labels.follow}</span>
                    <span class={cn(!on && 'invisible')}>
                        {labels.followed}
                    </span>
                    <span class="sr-only">{person.name}</span>
                </Button>
            </li>
        {/each}
    </ul>
    <p aria-live="polite" class="text-muted-foreground">
        {shown.length ? '' : labels.none}
    </p>
</section>
