<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsMarginNote = CommentEntry & {
        quote: string;
        resolved?: boolean;
    };

    export type CommentsMarginProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        text?: string;
        comments?: CommentsMarginNote[];
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        maxlength?: number;
        body?: Snippet<[CommentEntry]>;
        headerActions?: Snippet<[CommentEntry]>;
        editor?: Snippet<[CommentFieldEditor]>;
        onsend?: (
            text: string,
            parent: CommentsMarginNote,
        ) => CommentEntry | void | Promise<CommentEntry | void>;
        onresolve?: (comment: CommentsMarginNote, resolved: boolean) => void;
        labels?: {
            passage: string;
            reply: string;
            oneReply: string;
            replies: string;
            resolve: string;
            reopen: string;
            resolved: string;
            send: string;
            cancel: string;
            now: string;
        };
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Comment } from '@/components/comment';
    import { CommentField } from '@/components/comment-field';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'A green that forgives',
        description = 'Draft for the autumn issue. Noor wrote it, the others are reading along.',
        text = 'Celadon has a reputation. It runs, it crawls, and it shows every fingerprint you left on the clay three weeks ago. Most of us tried it once, scraped a shelf clean and went back to white.\n\nThis recipe is for the second try. It has four ingredients, and you can buy all of them in one shop. Mix it a day before you need it, sieve it twice, and stop when it runs off the brush like thin cream.\n\nDip each pot once and count to three. Keep the glaze a finger away from the foot, because it will move. Where it gathers it turns deep green, and where it is thin you see the clay.\n\nThen leave the kiln alone. The color happens on the way down, not at the top, so the slow cooling matters more than the last ten degrees.',
        comments = [
            {
                id: 'shelf',
                quote: 'scraped a shelf clean',
                name: 'Petra Lund',
                time: 'yesterday',
                dateTime: '2026-10-11T15:00',
                text: 'I feel seen. Could we add the picture of your shelf here?',
                replies: [
                    {
                        id: 'shelf-1',
                        name: 'Noor Aziz',
                        badge: 'Author',
                        time: '4 hours ago',
                        dateTime: '2026-10-12T08:10',
                        text: 'Only if yours goes next to it.',
                    },
                ],
            },
            {
                id: 'cream',
                quote: 'like thin cream',
                name: 'Kofi Mensah',
                time: 'yesterday',
                dateTime: '2026-10-11T16:45',
                text: 'Everyone has a different cream in the fridge. Maybe give the weight of one liter as well.',
            },
            {
                id: 'foot',
                quote: 'a finger away from the foot',
                name: 'Imre Halasz',
                time: '2 hours ago',
                dateTime: '2026-10-12T10:30',
                text: 'On tall vases I would make it two. Mine ran further than that.',
            },
        ],
        author = { name: 'Sanne Vos' },
        maxlength = 2000,
        body,
        headerActions,
        editor,
        onsend,
        onresolve,
        labels = {
            passage: 'Go to the passage',
            reply: 'Reply',
            oneReply: 'reply',
            replies: 'replies',
            resolve: 'Resolve',
            reopen: 'Reopen',
            resolved: 'resolved',
            send: 'Send',
            cancel: 'Cancel',
            now: 'just now',
        },
        class: className,
        ...restProps
    }: CommentsMarginProps = $props();

    const uid = $props.id();

    let notes = $derived(comments);
    let hovered = $state<string | null>(null);
    let pinned = $state<string | null>(null);
    let showResolved = $state(false);

    const active = $derived(hovered ?? pinned);
    const resolvedCount = $derived(
        notes.filter(({ resolved }) => resolved).length,
    );

    const paragraphs = $derived.by(() => {
        const placed: string[] = [];
        const open = notes.filter(({ resolved }) => !resolved || showResolved);

        const found = text
            .split(/\n\s*\n/)
            .filter((part) => part.trim())
            .map((part) => {
                const pieces: { text: string; note?: CommentsMarginNote }[] =
                    [];
                const marks = open
                    .map((note) => ({ note, start: part.indexOf(note.quote) }))
                    .filter(
                        ({ note, start }) =>
                            note.quote &&
                            start >= 0 &&
                            !placed.includes(note.id),
                    )
                    .sort((a, b) => a.start - b.start);
                let end = 0;

                for (const { note, start } of marks) {
                    if (start < end) {
                        continue;
                    }

                    pieces.push(
                        { text: part.slice(end, start) },
                        { text: note.quote, note },
                    );
                    placed.push(note.id);
                    end = start + note.quote.length;
                }

                pieces.push({ text: part.slice(end) });

                return { pieces, rest: [] as CommentsMarginNote[] };
            });

        found
            .at(-1)
            ?.rest.push(...open.filter(({ id }) => !placed.includes(id)));

        return found;
    });

    const order = $derived(
        paragraphs.flatMap(({ pieces, rest }) => [
            ...pieces.flatMap(({ note }) => (note ? [note] : [])),
            ...rest,
        ]),
    );

    const topOf = (note: CommentsMarginNote, index: number) => {
        const beside = paragraphs.some(({ rest }) => rest.includes(note))
            ? '0px'
            : `calc(anchor(--${uid}-passage-${index} top) - 0.75rem)`;

        return index
            ? `max(${beside}, calc(anchor(--${uid}-note-${index - 1} bottom) + 0.75rem))`
            : beside;
    };

    function makeRoom(container: HTMLElement) {
        const observer = new ResizeObserver(() => {
            const end = Math.max(
                0,
                ...[...container.querySelectorAll('aside')]
                    .filter(
                        (note) =>
                            getComputedStyle(note).position === 'absolute',
                    )
                    .map((note) => note.offsetTop + note.offsetHeight),
            );

            container.style.minHeight = end ? `${end}px` : '';
        });

        void order;
        observer.observe(container);
        container
            .querySelectorAll('aside')
            .forEach((note) => observer.observe(note));

        return () => observer.disconnect();
    }

    const change = (id: string, next: Partial<CommentsMarginNote>) =>
        (notes = notes.map((note) =>
            note.id === id ? { ...note, ...next } : note,
        ));

    async function send(reply: string, note: CommentsMarginNote) {
        const before = comments;
        const entry = (await onsend?.(reply, note)) ?? {
            id: crypto.randomUUID(),
            name: author?.name ?? '',
            picture: author?.picture,
            time: labels.now,
            text: reply,
        };

        if (comments === before) {
            change(note.id, { replies: [...(note.replies ?? []), entry] });
        }
    }

    async function pick(event: MouseEvent, id: string) {
        event.preventDefault();

        const aside = document.getElementById(`${uid}-note-${id}`);
        const floats = aside && getComputedStyle(aside).float !== 'none';

        pinned = pinned === id && !floats ? null : id;
        await tick();

        if (pinned) {
            aside?.focus({ preventScroll: true });
            aside?.scrollIntoView({ block: 'nearest' });
        }
    }

    function goBack(event: MouseEvent, id: string) {
        event.preventDefault();
        document.getElementById(`${uid}-passage-${id}`)?.focus();
    }

    async function resolve(note: CommentsMarginNote, resolved: boolean) {
        change(note.id, { resolved });
        onresolve?.(note, resolved);

        if (resolved) {
            pinned = null;
            hovered = null;
            await tick();
            ref?.querySelector<HTMLElement>('[data-resolved-toggle]')?.focus();
        }
    }

    const point = (id: string) => ({
        onpointerenter: (event: PointerEvent) => {
            if (event.pointerType === 'mouse') {
                hovered = id;
            }
        },
        onpointerleave: () => (hovered = null),
    });
</script>

{#snippet noteCard(note: CommentsMarginNote, index: number)}
    {const replies = $derived(note.replies ?? [])}
    <aside
        id="{uid}-note-{note.id}"
        data-tlxk="comments-margin-note"
        data-active={active === note.id || undefined}
        data-pinned={pinned === note.id || undefined}
        data-resolved={note.resolved || undefined}
        aria-label={note.name}
        tabindex="-1"
        style:anchor-name="--{uid}-note-{index}"
        style:--top={topOf(note, index)}
        {...point(note.id)}
        class="group/note float-left clear-left mb-6 hidden w-full rounded-xl border bg-card p-4 text-card-foreground transition-[border-color,translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [--comment-avatar:1.75rem] [--comment-gap:0.625rem] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-active:border-primary data-active:shadow-lg data-pinned:block motion-reduce:transition-none @3xl:float-right @3xl:clear-right @3xl:mb-3 @3xl:block @3xl:w-72 @3xl:supports-[top:anchor(top)]:[@media(scripting:enabled)]:absolute @3xl:supports-[top:anchor(top)]:[@media(scripting:enabled)]:end-0 @3xl:supports-[top:anchor(top)]:[@media(scripting:enabled)]:top-(--top) @3xl:data-active:-translate-x-2 data-resolved:border-dashed data-resolved:bg-transparent [@media(scripting:none)]:block"
    >
        <a
            href="#{uid}-passage-{note.id}"
            aria-label="{labels.passage}: {note.quote}"
            onclick={(event) => goBack(event, note.id)}
            class="mb-2 block truncate rounded-e-sm border-s-2 border-primary ps-2 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {note.quote}
        </a>
        {@render entryOf(note)}
        {#if replies.length}
            <p
                class="mt-2 ps-[calc(var(--comment-avatar)+var(--comment-gap))] text-sm text-muted-foreground tabular-nums group-data-pinned/note:hidden [@media(scripting:none)]:hidden"
            >
                {replies.length}
                {replies.length === 1 ? labels.oneReply : labels.replies}
            </p>
            <ol
                role="list"
                class="mt-4 hidden flex-col gap-4 group-data-pinned/note:flex [@media(scripting:none)]:flex"
            >
                {#each replies as reply (reply.id)}
                    <li>{@render entryOf(reply)}</li>
                {/each}
            </ol>
        {/if}
        <div
            class="mt-4 hidden flex-col gap-2 group-data-pinned/note:flex [@media(scripting:none)]:hidden"
        >
            {#if author && !note.resolved}
                <CommentField
                    label="{labels.reply}: {note.name}"
                    placeholder={labels.reply}
                    sendLabel={labels.send}
                    cancelLabel={labels.cancel}
                    {maxlength}
                    {editor}
                    onsend={(reply) => send(reply, note)}
                />
            {/if}
            <Button
                variant="ghost"
                size="sm"
                onclick={() => resolve(note, !note.resolved)}
                class="-ms-2 self-start text-muted-foreground"
            >
                {#if !note.resolved}
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                {/if}
                {note.resolved ? labels.reopen : labels.resolve}
            </Button>
        </div>
    </aside>
{/snippet}

{#snippet entryOf(entry: CommentEntry)}
    {#snippet corner()}{@render headerActions?.(entry)}{/snippet}
    <Comment
        name={entry.name}
        picture={entry.picture}
        href={entry.href}
        badge={entry.badge}
        time={entry.time}
        dateTime={entry.dateTime}
        edited={entry.edited}
        headerActions={headerActions ? corner : undefined}
    >
        {#if body}{@render body(entry)}{:else}{entry.text}{/if}
    </Comment>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-margin"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        '@container mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16',
        className,
    )}
>
    <Heading as="h2" id="{uid}-title" class="mb-0 max-w-[38rem]">
        {title}
    </Heading>
    {#if description}
        <p class="mt-3 max-w-[38rem] text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <div aria-live="polite" class="min-h-11 pt-3">
        {#if resolvedCount}
            <Button
                variant="outline"
                size="sm"
                data-resolved-toggle
                aria-pressed={showResolved}
                onclick={() => (showResolved = !showResolved)}
                class="tabular-nums aria-pressed:bg-muted"
            >
                {resolvedCount}
                {labels.resolved}
            </Button>
        {/if}
    </div>

    <div {@attach makeRoom} class="relative mt-3 flow-root">
        {#each paragraphs as { pieces, rest }, p (p)}
            <p
                class="float-left clear-left w-full pb-6 leading-[1.75] text-pretty @3xl:w-[min(38rem,100%-21rem)]"
            >
                {#each pieces as { text: piece, note }, i (i)}
                    {#if note}
                        <a
                            id="{uid}-passage-{note.id}"
                            href="#{uid}-note-{note.id}"
                            data-tlxk="comments-margin-passage"
                            data-active={active === note.id || undefined}
                            data-resolved={note.resolved || undefined}
                            aria-expanded={pinned === note.id}
                            onclick={(event) => pick(event, note.id)}
                            style:anchor-name="--{uid}-passage-{order.indexOf(
                                note,
                            )}"
                            {...point(note.id)}
                            class="rounded-xs bg-linear-to-r from-[color-mix(in_oklab,var(--primary)_28%,transparent)] to-[color-mix(in_oklab,var(--primary)_28%,transparent)] bg-[length:100%_0.1875rem] bg-bottom bg-no-repeat outline-none transition-[background-size] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 data-active:bg-[length:100%_100%] motion-reduce:transition-none"
                        >
                            {piece}
                        </a>
                    {:else}{piece}{/if}
                {/each}
            </p>
            {#each [...pieces.flatMap( ({ note }) => (note ? [note] : []) ), ...rest] as note (note.id)}
                {@render noteCard(note, order.indexOf(note))}
            {/each}
        {/each}
    </div>
</section>
