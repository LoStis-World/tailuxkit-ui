<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsStackProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        comments?: CommentEntry[];
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        open?: string[];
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
        title = 'What others got out of the kiln',
        comments = [
            {
                id: '1',
                name: 'Petra Lund',
                time: '2 days ago',
                dateTime: '2026-10-10T14:00',
                text: 'Third firing with this schedule and the first one without a single pinhole. I held it at the top for twenty minutes instead of ten.',
                likes: 31,
                replies: [
                    {
                        id: '1-1',
                        name: 'Kofi Mensah',
                        time: '2 days ago',
                        dateTime: '2026-10-10T16:30',
                        text: 'Did the longer hold change the color? Mine turned a little gray when I tried fifteen.',
                        likes: 3,
                    },
                    {
                        id: '1-2',
                        name: 'Petra Lund',
                        time: 'yesterday',
                        dateTime: '2026-10-11T08:05',
                        text: 'A touch darker, yes. I like it better that way.',
                        likes: 8,
                    },
                    {
                        id: '1-3',
                        name: 'Noor Aziz',
                        badge: 'Author',
                        time: 'yesterday',
                        dateTime: '2026-10-11T09:40',
                        text: 'I am adding your twenty minutes to the notes, with your name on it.',
                        likes: 12,
                    },
                    {
                        id: '1-4',
                        name: 'Imre Halasz',
                        time: '5 hours ago',
                        dateTime: '2026-10-12T07:20',
                        text: 'Trying this tonight.',
                        likes: 1,
                    },
                ],
            },
            {
                id: '2',
                name: 'Aino Salmi',
                time: '3 days ago',
                dateTime: '2026-10-09T19:12',
                text: 'Small warning for everyone with an old kiln: mine reads forty degrees too hot. Put a cone in, do not trust the display.',
                likes: 18,
                replies: [
                    {
                        id: '2-1',
                        name: 'Tomas Reyes',
                        time: '3 days ago',
                        dateTime: '2026-10-09T20:00',
                        text: 'Same here, and it gets worse every winter.',
                        likes: 5,
                    },
                ],
            },
            {
                id: '3',
                name: 'Kofi Mensah',
                time: 'last week',
                dateTime: '2026-10-05T12:00',
                text: 'Works on porcelain as well. Go thinner than you think.',
                likes: 7,
            },
        ],
        author = { name: 'Sanne Vos' },
        open = $bindable([]),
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
    }: CommentsStackProps = $props();

    const uid = $props.id();

    let list = $derived(comments);
    const score = ({ likes = 0, liked, vote = 0 }: CommentEntry) =>
        likes + (voting === 'arrows' ? vote : liked ? 1 : 0);
    const top = $derived.by(() => {
        if (typeof highlight === 'string') {
            return highlight;
        }

        const best = highlight
            ? comments.reduce<CommentEntry | undefined>(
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
    let added = $state<string[]>([]);

    const flatten = (entry: CommentEntry): CommentEntry[] =>
        (entry.replies ?? []).flatMap((reply) => [reply, ...flatten(reply)]);

    const count = $derived(
        list.reduce((sum, entry) => sum + 1 + flatten(entry).length, 0),
    );

    function toggle(id: string) {
        open = open.includes(id)
            ? open.filter((entry) => entry !== id)
            : [...open, id];
    }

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
            list = parent
                ? list.map((item) =>
                      item.id === parent.id
                          ? {
                                ...item,
                                replies: [...(item.replies ?? []), entry],
                            }
                          : item,
                  )
                : [entry, ...list];
        }

        if (parent) {
            void leave(parent);
        }
    }

    function reply(entry: CommentEntry) {
        answering = entry.id;
        open = [...new Set([...open, entry.id])];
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

{#snippet card(entry: CommentEntry, buttons?: Snippet)}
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
        class="rounded-[calc(var(--radius)*1.6)] border bg-card p-4 data-highlight:border-primary text-card-foreground @lg:p-5"
    >
        {#if body}{@render body(entry)}{:else}{entry.text}{/if}
        {#snippet actions()}
            {@render tools(entry, buttons)}
        {/snippet}
    </Comment>
{/snippet}

{#snippet tools(entry: CommentEntry, buttons?: Snippet)}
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
    {@render buttons?.()}
    {@render actions?.(entry)}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-stack"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        '@container mx-auto w-full max-w-2xl px-4 py-12 *:[--comment-avatar:1.75rem] sm:px-6 sm:py-16 @lg:*:[--comment-avatar:2.25rem]',
        className,
    )}
>
    <Heading as="h2" id="{uid}-title" class="mb-0">
        {title}
        <span class="text-base font-normal text-muted-foreground tabular-nums">
            {count}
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
        <ol role="list" class="mt-8 flex flex-col gap-6">
            {#each list as entry (entry.id)}
                {const replies = $derived(flatten(entry))}
                {const isOpen = $derived(open.includes(entry.id))}
                <li
                    data-tlxk="comments-stack-item"
                    data-open={isOpen || undefined}
                    class={cn(
                        'group/pile relative [--edge:0.625rem] has-[[data-pile]:hover]:[--edge:0.9375rem]',
                        added.includes(entry.id) &&
                            'transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none starting:-translate-y-3 starting:opacity-0',
                    )}
                >
                    <div class="relative z-10">
                        {#snippet buttons()}
                            {#if author}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    data-reply={entry.id}
                                    aria-expanded={answering === entry.id}
                                    onclick={() =>
                                        answering === entry.id
                                            ? leave(entry)
                                            : reply(entry)}
                                    class="text-muted-foreground [@media(scripting:none)]:hidden"
                                >
                                    {labels.reply}
                                    <span class="sr-only">{entry.name}</span>
                                </Button>
                            {/if}
                            {#if replies.length}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    data-pile
                                    aria-expanded={isOpen}
                                    aria-controls="{uid}-{entry.id}"
                                    onclick={() => toggle(entry.id)}
                                    class="ms-auto gap-2 text-muted-foreground after:absolute after:inset-x-0 after:top-full after:h-8 active:not-aria-[haspopup]:translate-none group-data-open/pile:after:hidden [@media(scripting:none)]:hidden"
                                >
                                    <span
                                        aria-hidden="true"
                                        class="flex -space-x-0.5"
                                    >
                                        {#each replies.slice(0, 3) as person (person.id)}
                                            <span
                                                class="grid size-6 place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] text-[0.5625rem] font-semibold text-black/70 ring-2 ring-card dark:bg-[oklch(0.34_0_0)] dark:text-white/80"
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
                                        {replies.length}
                                        {replies.length === 1
                                            ? labels.oneReply
                                            : labels.replies}
                                    </span>
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        aria-hidden="true"
                                        class="transition-[rotate] duration-300 group-data-open/pile:rotate-180 motion-reduce:transition-none"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </Button>
                            {/if}
                        {/snippet}
                        {@render card(entry, buttons)}
                    </div>

                    {#if replies.length}
                        <ol
                            id="{uid}-{entry.id}"
                            role="list"
                            aria-label="{labels.replies}: {entry.name}"
                        >
                            {#each replies as item, i (item.id)}
                                <li
                                    data-tlxk="comments-stack-reply"
                                    style:--i={i}
                                    class={cn(
                                        'relative z-[calc(9-var(--i))] -mt-4 flex h-[calc(1rem+var(--edge))] flex-col justify-end overflow-clip rounded-[calc(var(--radius)*1.6)] transition-[height,margin,scale] delay-[calc(min(var(--i),5)*30ms)] duration-[calc(450ms*var(--motion-tempo,1))] ease-[cubic-bezier(0.22,1,0.36,1)] [interpolate-size:allow-keywords] not-group-data-open/pile:scale-x-[calc(1-0.035*(var(--i)+1))] group-data-open/pile:mt-3 group-data-open/pile:h-auto motion-reduce:transition-none [@media(scripting:none)]:mt-3 [@media(scripting:none)]:h-auto [@media(scripting:none)]:scale-x-100',
                                        i > 2 &&
                                            'not-group-data-open/pile:mt-0 not-group-data-open/pile:h-0 [@media(scripting:none)]:mt-3! [@media(scripting:none)]:h-auto!',
                                        '*:transition-[visibility] *:duration-300 not-group-data-open/pile:*:*:invisible [@media(scripting:none)]:*:*:visible',
                                    )}
                                >
                                    {@render card(item)}
                                </li>
                            {/each}
                        </ol>
                    {/if}

                    {#if answering === entry.id}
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
                            class="mt-3"
                            {@attach startWriting}
                        />
                    {/if}
                </li>
            {/each}
        </ol>
    {:else}
        <p class="mt-8 text-muted-foreground">{labels.none}</p>
    {/if}
</section>
