<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsThreadProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        comments?: CommentEntry[];
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        levels?: number;
        voting?: 'like' | 'arrows';
        highlight?: boolean | string;
        maxlength?: number;
        body?: Snippet<[CommentEntry]>;
        headerActions?: Snippet<[CommentEntry]>;
        actions?: Snippet<[CommentEntry]>;
        editor?: Snippet<[CommentFieldEditor]>;
        onsend?: (
            text: string,
            parent: CommentEntry | null,
        ) => CommentEntry | void | Promise<CommentEntry | void>;
        onlike?: (comment: CommentEntry, liked: boolean) => void;
        onvote?: (comment: CommentEntry, vote: -1 | 0 | 1) => void;
        labels?: {
            write: string;
            reply: string;
            replyTo: string;
            oneReply: string;
            replies: string;
            like: string;
            vote: string;
            top: string;
            send: string;
            cancel: string;
            now: string;
            none: string;
        };
    };

    const branchClass =
        'relative before:absolute before:top-0 before:start-[calc(-1*(var(--comment-avatar)/2+var(--comment-gap))-1px)] before:h-[calc(1.25rem+var(--comment-avatar)/2)] before:w-[calc(var(--comment-avatar)/2+var(--comment-gap)-3px)] before:rounded-es-2xl before:border-s-2 before:border-b-2 before:border-(--line) before:transition-colors before:duration-300 after:absolute after:inset-y-0 after:start-[calc(-1*(var(--comment-avatar)/2+var(--comment-gap))-1px)] after:w-0.5 after:bg-(--line) after:transition-colors after:duration-300 last:after:hidden hover:before:z-1 hover:before:border-(--line-lit) has-focus-visible:before:z-1 has-focus-visible:before:border-(--line-lit) has-[~li:hover,~li_:focus-visible]:after:bg-(--line-lit)';
    const trunkClass =
        'before:absolute before:start-[calc(var(--comment-avatar)/2-1px)] before:w-0.5 before:bg-(--line) before:transition-colors before:duration-300';
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { getInitials } from '@/lib/get-initials.js';
    import { Button } from '@/components/ui/button';
    import { Comment } from '@/components/comment';
    import { CommentField } from '@/components/comment-field';
    import { Heading } from '@/components/heading';
    import { LikeButton } from '@/components/like-button';
    import { Picture } from '@/components/picture';
    import { VoteButtons } from '@/components/vote-buttons';

    let {
        ref = $bindable(null),
        title = 'Comments',
        comments = [
            {
                id: '1',
                name: 'Imre Halasz',
                time: '3 hours ago',
                dateTime: '2026-10-12T09:10',
                text: 'Same clay, same glaze, and mine crawled back from the rim on every bowl. The tiles were fine. What am I missing?',
                likes: 14,
                replies: [
                    {
                        id: '1-1',
                        name: 'Noor Aziz',
                        badge: 'Author',
                        time: '2 hours ago',
                        dateTime: '2026-10-12T10:02',
                        text: 'Dust, most likely. Tiles go straight from the shelf into the bucket, bowls stand around for a week. Wipe the rim with a damp sponge and let it dry overnight.',
                        likes: 21,
                        replies: [
                            {
                                id: '1-1-1',
                                name: 'Imre Halasz',
                                time: '1 hour ago',
                                dateTime: '2026-10-12T11:15',
                                text: 'They stood next to the sanding table. That explains a lot.',
                                likes: 6,
                            },
                            {
                                id: '1-1-2',
                                name: 'Petra Lund',
                                time: '48 minutes ago',
                                dateTime: '2026-10-12T11:40',
                                text: 'Hand cream does the same, by the way. Ask me how I know.',
                                likes: 17,
                            },
                        ],
                    },
                    {
                        id: '1-2',
                        name: 'Tomas Reyes',
                        time: '35 minutes ago',
                        dateTime: '2026-10-12T11:53',
                        text: 'Check how thick it went on, too. Above two millimeters mine lets go of the rim no matter how clean the bowl is.',
                        likes: 4,
                    },
                ],
            },
            {
                id: '2',
                name: 'Aino Salmi',
                time: 'yesterday',
                dateTime: '2026-10-11T18:20',
                text: 'Fired this at cone 6 in an electric kiln and got the soft green from your second picture. Thank you for writing down the cooling times.',
                likes: 9,
            },
        ],
        author = { name: 'Sanne Vos' },
        levels = 3,
        voting = 'like',
        highlight = true,
        maxlength = 2000,
        body,
        headerActions,
        actions,
        editor,
        onsend,
        onlike,
        onvote,
        labels = {
            write: 'Write a comment',
            reply: 'Reply',
            replyTo: 'Reply to',
            oneReply: 'reply',
            replies: 'replies',
            like: 'Like',
            vote: 'Vote',
            top: 'Top comment',
            send: 'Send',
            cancel: 'Cancel',
            now: 'just now',
            none: 'No comments yet. Yours would be the first.',
        },
        class: className,
        ...restProps
    }: CommentsThreadProps = $props();

    const uid = $props.id();

    type Row = { entry: CommentEntry; to?: string };

    let list = $derived(comments);
    const score = ({ likes = 0, liked, vote = 0 }: CommentEntry) =>
        likes + (voting === 'arrows' ? vote : liked ? 1 : 0);
    const top = $derived.by(() => {
        if (typeof highlight === 'string') {
            return highlight;
        }

        const best = highlight
            ? everyone(comments).reduce<CommentEntry | undefined>(
                  (leader, entry) =>
                      score(entry) > (leader ? score(leader) : 0)
                          ? entry
                          : leader,
                  undefined,
              )
            : undefined;

        return best?.id;
    });

    let answering = $state<string | null>(null);
    let closed = $state<string[]>([]);
    let added = $state<string[]>([]);

    const everyone = (entries: CommentEntry[]): CommentEntry[] =>
        entries.flatMap((entry) => [entry, ...everyone(entry.replies ?? [])]);

    const count = (entries: CommentEntry[]): number =>
        entries.reduce((sum, { replies = [] }) => sum + 1 + count(replies), 0);

    const flatten = (parent: CommentEntry, to?: string): Row[] =>
        (parent.replies ?? []).flatMap((entry) => [
            { entry, to },
            ...flatten(entry, entry.name),
        ]);

    const rowsUnder = (entry: CommentEntry, level: number): Row[] =>
        level + 1 < levels
            ? (entry.replies ?? []).map((reply) => ({ entry: reply }))
            : flatten(entry);

    const insert = (
        entries: CommentEntry[],
        parent: string,
        entry: CommentEntry,
    ): CommentEntry[] =>
        entries.map((item) =>
            item.id === parent
                ? { ...item, replies: [...(item.replies ?? []), entry] }
                : item.replies
                  ? { ...item, replies: insert(item.replies, parent, entry) }
                  : item,
        );

    async function send(text: string, parent: CommentEntry | null) {
        const before = comments;
        const entry = (await onsend?.(text, parent)) ?? {
            id: crypto.randomUUID(),
            name: author?.name ?? '',
            picture: author?.picture,
            time: labels.now,
            text,
        };

        if (comments === before) {
            added = [...added, entry.id];
            list = parent ? insert(list, parent.id, entry) : [entry, ...list];
        }

        if (parent) {
            void leave(parent);
        }
    }

    function reply(entry: CommentEntry) {
        answering = entry.id;
        closed = closed.filter((id) => id !== entry.id);
    }

    async function leave(entry: CommentEntry) {
        answering = null;
        await tick();
        ref?.querySelector<HTMLElement>(
            `[data-reply="${CSS.escape(entry.id)}"]`,
        )?.focus();
    }

    function startWriting(form: HTMLFormElement) {
        form.querySelector('textarea')?.focus();
    }
</script>

{#snippet answer(entry: CommentEntry)}
    <li class={cn(branchClass, 'pt-5')}>
        <CommentField
            author={author?.name}
            picture={author?.picture}
            label="{labels.replyTo} {entry.name}"
            placeholder="{labels.replyTo} {entry.name}"
            sendLabel={labels.send}
            cancelLabel={labels.cancel}
            {maxlength}
            {editor}
            onsend={(text) => send(text, entry)}
            oncancel={() => leave(entry)}
            {@attach startWriting}
        />
    </li>
{/snippet}

{#snippet under(rows: Row[], entry: CommentEntry, level: number)}
    <ol
        role="list"
        class="ps-[calc(var(--comment-avatar)+var(--comment-gap))] pb-2"
    >
        {#each rows as row (row.entry.id)}
            {@render branch(row, level + 1)}
            {#if level + 2 >= levels && answering === row.entry.id}
                {@render answer(row.entry)}
            {/if}
        {/each}
        {#if answering === entry.id}
            {@render answer(entry)}
        {/if}
    </ol>
{/snippet}

{#snippet branch({ entry, to }: Row, level: number)}
    {const rows = $derived(
        level + 1 < levels ? rowsUnder(entry, level + 1) : [],
    )}
    {const isAnswering = $derived(answering === entry.id && level + 1 < levels)}
    <li
        data-tlxk="comments-thread-item"
        class={cn(
            'relative',
            level > 0 ? [branchClass, 'pt-5'] : 'pt-8 first:pt-0',
            '[&:has(>ol_li:hover,>ol_:focus-visible,>details_li:hover,>details_li_:focus-visible)>article]:before:bg-(--line-lit) [&:has(>details_li:hover,>details_li_:focus-visible)>details>summary]:before:bg-(--line-lit)',
            added.includes(entry.id) &&
                'transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none starting:translate-y-3 starting:opacity-0',
        )}
    >
        {#snippet corner()}{@render headerActions?.(entry)}{/snippet}
        <Comment
            name={entry.name}
            text={entry.text}
            picture={entry.picture}
            href={entry.href}
            badge={entry.badge}
            time={entry.time}
            dateTime={entry.dateTime}
            edited={entry.edited}
            highlight={top === entry.id}
            highlightLabel={labels.top}
            headerActions={headerActions ? corner : undefined}
            {to}
            class={cn(
                'relative isolate data-highlight:after:absolute data-highlight:after:-inset-x-2.5 data-highlight:after:-inset-y-2 data-highlight:after:-z-1 data-highlight:after:rounded-xl data-highlight:after:bg-primary/8',
                (rows.length || isAnswering) && [
                    trunkClass,
                    'before:top-[calc(var(--comment-avatar)+3px)] before:bottom-0',
                ],
            )}
        >
            {#if body}{@render body(entry)}{:else}{entry.text}{/if}
            {#snippet actions()}
                {@render buttons(entry)}
            {/snippet}
        </Comment>
        {#if rows.length}
            <details
                bind:open={
                    () => !closed.includes(entry.id),
                    (open) => {
                        closed = open
                            ? closed.filter((id) => id !== entry.id)
                            : [...closed, entry.id];
                    }
                }
                class="group/replies [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-y-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(250ms*var(--motion-tempo,1))] open:details-content:h-auto motion-reduce:details-content:transition-none"
            >
                <summary
                    class={cn(
                        trunkClass,
                        'group/summary relative grid w-fit cursor-pointer list-none grid-cols-[var(--comment-avatar)_auto] items-center gap-x-(--comment-gap) pt-1 text-sm text-muted-foreground outline-none select-none before:top-0 before:h-1/2 group-open/replies:before:h-full hover:text-foreground [&::-webkit-details-marker]:hidden',
                    )}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        aria-hidden="true"
                        class="relative size-5 justify-self-center rounded-full border bg-background p-0.5 text-foreground transition-colors group-hover/summary:border-(--line-lit)"
                    >
                        <path d="M6 12h12" />
                        <path
                            d="M12 6v12"
                            class="origin-center transition-[scale] duration-200 group-open/replies:scale-y-0 motion-reduce:transition-none"
                        />
                    </svg>
                    <span
                        class="-ms-1 flex h-8 items-center gap-2 rounded-md px-1 group-focus-visible/summary:ring-[3px] group-focus-visible/summary:ring-ring/50"
                    >
                        <span
                            aria-hidden="true"
                            class="flex -space-x-0.5 transition-opacity duration-200 group-open/replies:hidden"
                        >
                            {#each rows.slice(0, 3) as { entry: person } (person.id)}
                                <span
                                    class="grid size-6 place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] text-[0.5625rem] font-semibold text-black/70 ring-2 ring-background dark:bg-[oklch(0.34_0_0)] dark:text-white/80"
                                >
                                    {#if person.picture}
                                        <Picture
                                            src={person.picture}
                                            alt=""
                                            loading="lazy"
                                            sizes="24px"
                                            box={1}
                                            class="size-full object-cover"
                                        />
                                    {:else}
                                        {getInitials(person.name)}
                                    {/if}
                                </span>
                            {/each}
                        </span>
                        <span class="tabular-nums">
                            {count(entry.replies ?? [])}
                            {count(entry.replies ?? []) === 1
                                ? labels.oneReply
                                : labels.replies}
                        </span>
                    </span>
                </summary>
                {@render under(rows, entry, level)}
            </details>
        {:else if isAnswering}
            {@render under([], entry, level)}
        {/if}
    </li>
{/snippet}

{#snippet buttons(entry: CommentEntry)}
    {#if voting === 'arrows'}
        <VoteButtons
            label="{labels.vote} ({entry.name})"
            score={entry.likes ?? 0}
            value={entry.vote}
            roll
            onvote={(vote) => onvote?.(entry, vote)}
            class="ms-1 h-8 border-transparent bg-transparent"
        />
    {:else}
        <LikeButton
            iconOnly
            label="{labels.like} ({entry.name})"
            count={entry.likes ?? 0}
            checked={entry.liked}
            onchange={(event) => onlike?.(entry, event.currentTarget.checked)}
            class="h-8 gap-1.5 border-transparent bg-transparent px-2.5 text-muted-foreground"
        />
    {/if}
    {#if author}
        <Button
            variant="ghost"
            size="sm"
            data-reply={entry.id}
            aria-expanded={answering === entry.id}
            onclick={() =>
                answering === entry.id ? leave(entry) : reply(entry)}
            class="text-muted-foreground [@media(scripting:none)]:hidden"
        >
            {labels.reply}
            <span class="sr-only">{entry.name}</span>
        </Button>
    {/if}
    {@render actions?.(entry)}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-thread"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        '@container mx-auto w-full max-w-3xl px-4 py-12 [--line-lit:var(--primary)] [--line:color-mix(in_oklab,var(--foreground)_16%,var(--background))] *:[--comment-avatar:1.75rem] *:[--comment-gap:0.625rem] sm:px-6 sm:py-16 @lg:*:[--comment-avatar:2.25rem] @lg:*:[--comment-gap:0.75rem]',
        className,
    )}
>
    <Heading as="h2" id="{uid}-title" class="mb-0 flex items-baseline gap-2">
        {title}
        <span class="text-base font-normal text-muted-foreground tabular-nums">
            {count(list)}
        </span>
    </Heading>

    {#if author}
        <CommentField
            author={author.name}
            picture={author.picture}
            label={labels.write}
            placeholder={labels.write}
            sendLabel={labels.send}
            cancelLabel={labels.cancel}
            {maxlength}
            {editor}
            onsend={(text) => send(text, null)}
            class="mt-6"
        />
    {/if}

    {#if list.length}
        <ol role="list" class="mt-8">
            {#each list as entry (entry.id)}
                {@render branch({ entry }, 0)}
            {/each}
        </ol>
    {:else}
        <p class="mt-8 text-muted-foreground">{labels.none}</p>
    {/if}
</section>
