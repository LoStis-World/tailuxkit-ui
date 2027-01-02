<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsWallProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        intro?: string;
        comments?: CommentEntry[];
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        short?: number;
        highlight?: boolean | string;
        maxlength?: number;
        body?: Snippet<[CommentEntry]>;
        headerActions?: Snippet<[CommentEntry]>;
        actions?: Snippet<[CommentEntry]>;
        editor?: Snippet<[CommentFieldEditor]>;
        onsend?: (
            text: string,
        ) => CommentEntry | void | Promise<CommentEntry | void>;
        onlike?: (comment: CommentEntry, liked: boolean) => void;
        labels?: {
            invite: string;
            write: string;
            like: string;
            top: string;
            send: string;
            cancel: string;
            now: string;
            none: string;
        };
    };
</script>

<script lang="ts">
    import { prefersReducedMotion } from 'svelte/motion';
    import { cubicOut } from 'svelte/easing';
    import { cn } from '@/lib/utils.js';
    import { getInitials } from '@/lib/get-initials.js';
    import { Comment } from '@/components/comment';
    import { CommentField } from '@/components/comment-field';
    import { Heading } from '@/components/heading';
    import { LikeButton } from '@/components/like-button';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'The studio turns ten',
        intro = 'Ten years, two kilns and one flood. Leave a note for the shelf by the door.',
        comments = [
            {
                id: '1',
                name: 'Petra Lund',
                time: 'today',
                dateTime: '2026-10-12T09:10',
                text: 'I came for one evening because it was raining. That was six years ago. My kitchen now holds forty bowls and I can tell you who sat next to me when I made each of them.',
                likes: 24,
            },
            {
                id: '2',
                name: 'Kofi Mensah',
                time: 'today',
                dateTime: '2026-10-12T08:45',
                text: 'Happy birthday, old kiln!',
            },
            {
                id: '3',
                name: 'Aino Salmi',
                time: 'yesterday',
                dateTime: '2026-10-11T18:20',
                text: 'You let me fire a teapot without a lid and never said a word. Thank you for that.',
                likes: 17,
            },
            {
                id: '4',
                name: 'Imre Halasz',
                time: 'yesterday',
                dateTime: '2026-10-11T17:02',
                text: 'Ten more, please.',
            },
            {
                id: '5',
                name: 'Tomas Reyes',
                time: 'yesterday',
                dateTime: '2026-10-11T15:30',
                text: 'After the flood we carried wet clay up the stairs until midnight, and somebody had brought soup. I have not missed a Tuesday since.',
                likes: 21,
            },
            {
                id: '6',
                name: 'Mara Lindqvist',
                time: '2 days ago',
                dateTime: '2026-10-10T20:11',
                text: 'Still my favorite room.',
            },
            {
                id: '7',
                name: 'Jonas Weil',
                time: '2 days ago',
                dateTime: '2026-10-10T12:00',
                text: 'My daughter learned to count on your glaze buckets. She is taller than the kiln now.',
                likes: 19,
            },
            {
                id: '8',
                name: 'Lucia Ferro',
                time: '3 days ago',
                dateTime: '2026-10-09T10:40',
                text: 'The green one. Always.',
            },
            {
                id: '9',
                name: 'Ben Okafor',
                time: '3 days ago',
                dateTime: '2026-10-09T09:15',
                text: 'Every mug in our office has a thumbprint from this place. Nobody is allowed to put them in the dishwasher, and nobody has broken one yet.',
                likes: 9,
            },
        ],
        author = { name: 'Sanne Vos' },
        short = 32,
        highlight = true,
        maxlength = 600,
        body,
        headerActions,
        actions,
        editor,
        onsend,
        onlike,
        labels = {
            invite: 'Add yours to the wall',
            write: 'Write a note',
            like: 'Like',
            top: 'Most liked',
            send: 'Send',
            cancel: 'Cancel',
            now: 'just now',
            none: 'The wall is empty. Yours would be the first note.',
        },
        class: className,
        ...restProps
    }: CommentsWallProps = $props();

    const uid = $props.id();

    let list = $derived(comments);
    let added = $state<string[]>([]);

    const top = $derived.by(() => {
        if (typeof highlight === 'string') {
            return highlight;
        }

        const score = (entry?: CommentEntry) =>
            (entry?.likes ?? 0) + (entry?.liked ? 1 : 0);

        return highlight
            ? comments.reduce<CommentEntry | undefined>(
                  (leader, entry) =>
                      score(entry) > score(leader) ? entry : leader,
                  undefined,
              )?.id
            : undefined;
    });

    const isShort = ({ id, text }: CommentEntry) =>
        id !== top && text.length <= short && !text.includes('\n');

    const tiles = $derived.by(() => {
        const total = list.filter(isShort).length;
        const size = Math.ceil(total / Math.ceil(total / 3));
        const rows: { id: string; entries: CommentEntry[]; small: boolean }[] =
            [];
        let group: CommentEntry[] = [];

        for (const entry of list) {
            if (total < 2 || !isShort(entry)) {
                rows.push({ id: entry.id, entries: [entry], small: false });
            } else if (group.length && group.length < size) {
                group.push(entry);
            } else {
                group = [entry];
                rows.push({
                    id: `group-${rows.filter((row) => row.small).length}`,
                    entries: group,
                    small: true,
                });
            }
        }

        return rows;
    });

    const widthOf = (text: string) =>
        Math.min(30, 14 + text.length * 0.07).toFixed(1);

    function settle(
        _node: Element,
        { from, to }: { from: DOMRect; to: DOMRect },
    ) {
        const x = from.left - to.left;
        const y = from.top - to.top;

        return {
            duration: prefersReducedMotion.current ? 0 : 500,
            easing: cubicOut,
            css: (_t: number, u: number) => `translate: ${x * u}px ${y * u}px;`,
        };
    }

    async function send(text: string) {
        const before = comments;
        const entry = (await onsend?.(text)) ?? {
            id: crypto.randomUUID(),
            name: author?.name ?? '',
            picture: author?.picture,
            time: labels.now,
            text,
        };

        if (comments === before) {
            added = [...added, entry.id];
            list = [entry, ...list];
        }
    }
</script>

{#snippet note(entry: CommentEntry)}
    <article
        aria-labelledby="{uid}-{entry.id}"
        data-tlxk="comments-wall-note"
        data-added={added.includes(entry.id) || undefined}
        class="flex h-full items-center gap-3 rounded-[1.75rem] bg-muted py-2 ps-2 pe-4 text-foreground transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none starting:data-added:scale-90 starting:data-added:opacity-0"
    >
        <span
            aria-hidden="true"
            class="grid size-9 shrink-0 place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] text-xs font-semibold text-black/70 dark:bg-[oklch(0.34_0_0)] dark:text-white/80"
        >
            {#if entry.picture}
                <Picture
                    src={entry.picture}
                    alt=""
                    loading="lazy"
                    sizes="36px"
                    box={1}
                    class="size-full object-cover"
                />
            {:else}
                {getInitials(entry.name)}
            {/if}
        </span>
        <div class="min-w-0 flex-1 leading-snug wrap-anywhere">
            {#if body}{@render body(entry)}{:else}<p>{entry.text}</p>{/if}
            <p class="text-sm text-muted-foreground">
                <svelte:element
                    this={entry.href ? 'a' : 'span'}
                    id="{uid}-{entry.id}"
                    href={entry.href}
                    class="rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&[href]]:hover:underline"
                >
                    {entry.name}
                </svelte:element>
                {#if entry.time}
                    <time datetime={entry.dateTime} class="sr-only">
                        {entry.time}
                    </time>
                {/if}
            </p>
        </div>
        {@render headerActions?.(entry)}
    </article>
{/snippet}

{#snippet card(entry: CommentEntry)}
    {#snippet corner()}{@render headerActions?.(entry)}{/snippet}
    <Comment
        name={entry.name}
        picture={entry.picture}
        href={entry.href}
        badge={entry.badge}
        time={entry.time}
        dateTime={entry.dateTime}
        edited={entry.edited}
        highlight={top === entry.id}
        highlightLabel={labels.top}
        headerActions={headerActions ? corner : undefined}
        data-added={added.includes(entry.id) || undefined}
        class="h-full content-start rounded-[1.75rem] border bg-card p-5 pb-3 text-card-foreground transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-highlight:border-primary motion-reduce:transition-none starting:data-added:scale-90 starting:data-added:opacity-0"
    >
        {#if body}{@render body(entry)}{:else}{entry.text}{/if}
        {#snippet actions()}
            {@render tools(entry)}
        {/snippet}
    </Comment>
{/snippet}

{#snippet tools(entry: CommentEntry)}
    <LikeButton
        iconOnly
        label="{labels.like} ({entry.name})"
        count={entry.likes ?? 0}
        checked={entry.liked}
        onchange={(event) => onlike?.(entry, event.currentTarget.checked)}
        class="h-8 gap-1.5 border-transparent bg-transparent px-2.5 text-muted-foreground"
    />
    {@render actions?.(entry)}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-wall"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        'mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16',
        className,
    )}
>
    <Heading as="h2" id="{uid}-title" class="mb-0">{title}</Heading>
    {#if intro}
        <p class="mt-2 max-w-prose text-pretty text-muted-foreground">
            {intro}
        </p>
    {/if}

    <div class="mt-8 flex flex-wrap gap-3">
        {#if author}
            <div
                data-tlxk="comments-wall-write"
                class="flex min-w-0 flex-[22_1_min(100%,22rem)] flex-col justify-between gap-4 rounded-[1.75rem] bg-primary p-5 text-primary-foreground"
            >
                <p class="text-lg font-medium">{labels.invite}</p>
                <CommentField
                    label={labels.write}
                    placeholder={labels.write}
                    sendLabel={labels.send}
                    cancelLabel={labels.cancel}
                    {maxlength}
                    {editor}
                    onsend={send}
                    class="**:data-[status=failed]:text-primary-foreground"
                />
            </div>
        {/if}
        <ol role="list" class="contents">
            {#each tiles as tile (tile.id)}
                <li
                    animate:settle
                    data-tlxk="comments-wall-tile"
                    style:--w={tile.small ? 15 : widthOf(tile.entries[0].text)}
                    class="min-w-0 flex-[var(--w)_1_min(100%,calc(var(--w)*1rem))]"
                >
                    {#if tile.small}
                        <ul role="list" class="grid h-full auto-rows-fr gap-3">
                            {#each tile.entries as entry (entry.id)}
                                <li>{@render note(entry)}</li>
                            {/each}
                        </ul>
                    {:else}
                        {@render card(tile.entries[0])}
                    {/if}
                </li>
            {/each}
        </ol>
    </div>

    {#if !list.length}
        <p class="mt-6 text-muted-foreground">{labels.none}</p>
    {/if}
</section>
