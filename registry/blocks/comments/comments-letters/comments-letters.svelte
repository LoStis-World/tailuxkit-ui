<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsLettersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        intro?: string;
        comments?: CommentEntry[];
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        initial?: boolean;
        maxlength?: number;
        body?: Snippet<[CommentEntry]>;
        actions?: Snippet<[CommentEntry]>;
        editor?: Snippet<[CommentFieldEditor]>;
        onsend?: (
            text: string,
        ) => CommentEntry | void | Promise<CommentEntry | void>;
        onlike?: (comment: CommentEntry, liked: boolean) => void;
        labels?: {
            write: string;
            like: string;
            edited: string;
            send: string;
            cancel: string;
            now: string;
            none: string;
        };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { CommentField } from '@/components/comment-field';
    import { Heading } from '@/components/heading';
    import { LikeButton } from '@/components/like-button';

    let {
        ref = $bindable(null),
        title = 'Letters to the studio',
        intro = 'We asked what you would tell somebody who sits down at a wheel for the first time.',
        comments = [
            {
                id: '1',
                name: 'Petra Lund',
                time: 'October 4',
                dateTime: '2026-10-04',
                text: 'Bring a towel you do not love and a friend who does not mind silence. The first hour is only about keeping a lump of clay in the middle, and it will not stay there. It did not stay there for me until the third week.\n\nWhat nobody told me is how quiet your head gets. You cannot think about work and about the wall of a bowl at the same time. I still have the first one. It leans to the left and holds exactly four walnuts.\n\nYou will also meet people whose job you do not know until spring. Nobody asks. You talk about handles, and whether a mug needs one, and about the cat that sleeps on the warm side of the kiln.\n\nIf you take one thing home that evening, let it be the towel.',
                likes: 42,
            },
            {
                id: '2',
                name: 'Kofi Mensah',
                time: 'October 6',
                dateTime: '2026-10-06',
                text: 'Cut your bowls in half. I know how that sounds after an hour of work, but it is the only way to see how thick the wall really is, and where your hands got nervous.\n\nThe halves tell you more than any teacher can. A thick foot means you were afraid to go down. A thin spot halfway up means you looked at your neighbor. Put them next to each other on the windowsill and you can watch yourself getting calmer from left to right.\n\nI cut the first twenty. Number twenty-one is the one we eat from.',
                likes: 35,
                replies: [
                    {
                        id: '2-1',
                        name: 'Noor Aziz',
                        badge: 'Studio',
                        text: 'We now keep a wire at every wheel because of this letter.',
                    },
                ],
            },
            {
                id: '3',
                name: 'Aino Salmi',
                time: 'October 9',
                dateTime: '2026-10-09',
                text: 'Do not wait for a good idea. Make ten small cups, all the same, and the idea comes at number seven.\n\nAnd write on the bottom which glaze you used. You think you will remember. In spring you will stand in front of the shelf with the most beautiful green of your life in your hand, and no way back to it.',
                likes: 28,
            },
        ],
        author = { name: 'Sanne Vos' },
        initial = true,
        maxlength = 4000,
        body,
        actions,
        editor,
        onsend,
        onlike,
        labels = {
            write: 'Write your letter',
            like: 'Like',
            edited: 'edited',
            send: 'Send',
            cancel: 'Cancel',
            now: 'just now',
            none: 'No letters yet. Yours would be the first.',
        },
        class: className,
        ...restProps
    }: CommentsLettersProps = $props();

    const uid = $props.id();

    let list = $derived(comments);
    let added = $state<string[]>([]);

    const flatten = (entry: CommentEntry): CommentEntry[] =>
        (entry.replies ?? []).flatMap((reply) => [reply, ...flatten(reply)]);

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
            list = [...list, entry];
        }
    }
</script>

{#snippet person({
    id,
    name,
    href,
}: Pick<CommentEntry, 'id' | 'name' | 'href'>)}
    <svelte:element
        this={href ? 'a' : 'span'}
        id="{uid}-{id}"
        {href}
        class="rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&[href]]:hover:underline"
    >
        {name}
    </svelte:element>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-letters"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        '@container mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16',
        className,
    )}
>
    <Heading as="h2" id="{uid}-title" class="mb-0">{title}</Heading>
    {#if intro}
        <p class="mt-2 max-w-prose text-pretty text-muted-foreground">
            {intro}
        </p>
    {/if}

    {#if list.length}
        <ol role="list" class="mt-10 @2xl:mt-14">
            {#each list as entry, i (entry.id)}
                <li
                    data-tlxk="comments-letters-item"
                    data-added={added.includes(entry.id) || undefined}
                    class="border-t py-8 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none @2xl:py-12 starting:data-added:translate-y-4 starting:data-added:opacity-0"
                >
                    <article
                        aria-labelledby="{uid}-{entry.id}"
                        class="grid gap-x-12 gap-y-4 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,9fr)]"
                    >
                        <header
                            class="top-(--letters-top,2rem) self-start @2xl:sticky"
                        >
                            <p
                                class="font-heading text-2xl leading-tight font-semibold text-balance wrap-anywhere"
                            >
                                {@render person(entry)}
                            </p>
                            <p class="mt-1 text-sm text-muted-foreground">
                                {#if entry.badge}<span>
                                        {entry.badge},
                                    </span>{/if}
                                {#if entry.time}
                                    <time datetime={entry.dateTime}>
                                        {entry.time}
                                    </time>
                                {/if}
                                {#if entry.edited}
                                    <span>({labels.edited})</span>
                                {/if}
                            </p>
                        </header>
                        <div class="min-w-0 max-w-prose">
                            <div
                                data-tlxk="comments-letters-text"
                                data-initial={(initial && i === 0) || undefined}
                                class="leading-relaxed text-pretty wrap-anywhere whitespace-pre-line has-[>*]:whitespace-normal data-initial:first-letter:me-3 data-initial:first-letter:font-heading data-initial:first-letter:font-semibold data-initial:first-letter:text-primary data-initial:first-letter:[-webkit-initial-letter:3] data-initial:first-letter:[initial-letter:3]"
                            >
                                {#if body}{@render body(
                                        entry,
                                    )}{:else}{entry.text}{/if}
                            </div>
                            {#each flatten(entry) as reply (reply.id)}
                                <article
                                    aria-labelledby="{uid}-{reply.id}"
                                    data-tlxk="comments-letters-reply"
                                    class="mt-6 border-s-2 border-primary ps-5"
                                >
                                    <p class="text-sm text-muted-foreground">
                                        <span
                                            class="font-medium text-foreground"
                                        >
                                            {@render person(reply)}
                                        </span>{#if reply.badge}, {reply.badge}{/if}
                                    </p>
                                    <div
                                        class="mt-1 leading-relaxed text-pretty wrap-anywhere whitespace-pre-line has-[>*]:whitespace-normal"
                                    >
                                        {#if body}{@render body(
                                                reply,
                                            )}{:else}{reply.text}{/if}
                                    </div>
                                </article>
                            {/each}
                            <div
                                class="-ms-2.5 mt-4 flex flex-wrap items-center gap-1"
                            >
                                <LikeButton
                                    iconOnly
                                    label="{labels.like} ({entry.name})"
                                    count={entry.likes ?? 0}
                                    checked={entry.liked}
                                    onchange={(event) =>
                                        onlike?.(
                                            entry,
                                            event.currentTarget.checked,
                                        )}
                                    class="h-8 gap-1.5 border-transparent bg-transparent px-2.5 text-muted-foreground"
                                />
                                {@render actions?.(entry)}
                            </div>
                        </div>
                    </article>
                </li>
            {/each}
        </ol>
    {:else}
        <p class="mt-8 text-muted-foreground">{labels.none}</p>
    {/if}

    {#if author}
        <div
            data-tlxk="comments-letters-write"
            class="grid gap-x-12 gap-y-4 border-t pt-8 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] @2xl:pt-12"
        >
            <p
                class="font-heading text-2xl leading-tight font-semibold text-balance wrap-anywhere"
            >
                {author.name}
            </p>
            <CommentField
                label={labels.write}
                placeholder={labels.write}
                sendLabel={labels.send}
                cancelLabel={labels.cancel}
                {maxlength}
                {editor}
                onsend={send}
                class="max-w-prose"
            />
        </div>
    {/if}
</section>
