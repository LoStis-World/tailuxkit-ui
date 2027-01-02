<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsDrawerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        comments?: CommentEntry[];
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        aside?: boolean;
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
        labels?: {
            write: string;
            reply: string;
            replyTo: string;
            like: string;
            close: string;
            send: string;
            cancel: string;
            now: string;
            none: string;
        };
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { prefersReducedMotion } from 'svelte/motion';
    import { cn } from '@/lib/utils.js';
    import { getInitials } from '@/lib/get-initials.js';
    import { Button } from '@/components/ui/button';
    import { Comment } from '@/components/comment';
    import { CommentField } from '@/components/comment-field';
    import { Heading } from '@/components/heading';
    import { LikeButton } from '@/components/like-button';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Comments',
        comments = [
            {
                id: '1',
                name: 'Petra Lund',
                time: '2 hours ago',
                dateTime: '2026-10-12T10:20',
                text: 'Opened the kiln this morning and the whole shelf is green. Not one of them is the same green.',
                likes: 14,
                replies: [
                    {
                        id: '1-1',
                        name: 'Noor Aziz',
                        badge: 'Author',
                        time: '1 hour ago',
                        dateTime: '2026-10-12T11:05',
                        text: 'That is the best part of it. Which shelf were the dark ones on?',
                        likes: 3,
                    },
                    {
                        id: '1-2',
                        name: 'Petra Lund',
                        time: '40 minutes ago',
                        dateTime: '2026-10-12T11:30',
                        text: 'Bottom, next to the door.',
                        likes: 2,
                    },
                ],
            },
            {
                id: '2',
                name: 'Kofi Mensah',
                time: 'yesterday',
                dateTime: '2026-10-11T19:45',
                text: 'I let it cool for two days and did not peek. Hardest part of the recipe.',
                likes: 22,
            },
            {
                id: '3',
                name: 'Aino Salmi',
                time: 'yesterday',
                dateTime: '2026-10-11T08:12',
                text: 'Does it hold up in the dishwasher? I want to make plates for everyday use.',
                likes: 6,
                replies: [
                    {
                        id: '3-1',
                        name: 'Imre Halasz',
                        time: 'yesterday',
                        dateTime: '2026-10-11T09:00',
                        text: 'Mine have been in there every day since spring. Still shiny.',
                        likes: 9,
                    },
                ],
            },
            {
                id: '4',
                name: 'Tomas Reyes',
                time: '3 days ago',
                dateTime: '2026-10-09T21:10',
                text: 'Thank you for the picture of the failed ones.',
                likes: 11,
            },
        ],
        author = { name: 'Sanne Vos' },
        aside = true,
        maxlength = 2000,
        body,
        headerActions,
        actions,
        editor,
        onsend,
        onlike,
        labels = {
            write: 'Write a comment',
            reply: 'Reply',
            replyTo: 'Reply to',
            like: 'Like',
            close: 'Close comments',
            send: 'Send',
            cancel: 'Cancel',
            now: 'just now',
            none: 'No comments yet. Yours would be the first.',
        },
        children,
        class: className,
        ...restProps
    }: CommentsDrawerProps = $props();

    const uid = $props.id();

    let list = $derived(comments);
    let added = $state<string[]>([]);
    let answering = $state<CommentEntry | null>(null);
    let panel = $state<HTMLElement | null>(null);
    let form = $state<HTMLFormElement | null>(null);

    const flatten = (entry: CommentEntry): CommentEntry[] =>
        (entry.replies ?? []).flatMap((reply) => [reply, ...flatten(reply)]);

    const count = $derived(
        list.reduce((sum, entry) => sum + 1 + flatten(entry).length, 0),
    );
    const people = $derived(
        [
            ...new Map(
                list
                    .flatMap((entry) => [entry, ...flatten(entry)])
                    .map((entry) => [entry.name, entry]),
            ).values(),
        ].slice(0, 3),
    );

    async function send(text: string) {
        const before = comments;
        const parent = answering;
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

        answering = null;
        await tick();
        show(entry.id);
    }

    function show(id: string) {
        panel
            ?.querySelector(`[data-entry="${CSS.escape(id)}"]`)
            ?.scrollIntoView({
                block: 'nearest',
                behavior: prefersReducedMotion.current ? 'auto' : 'smooth',
            });
    }

    function reply(entry: CommentEntry) {
        answering = entry;
        show(entry.id);
        form?.querySelector('textarea')?.focus();
    }
</script>

{#snippet face(entry: Pick<CommentEntry, 'name' | 'picture'>)}
    <span
        class="grid size-7 shrink-0 place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] text-[0.625rem] font-semibold text-black/70 ring-2 ring-card dark:bg-[oklch(0.34_0_0)] dark:text-white/80"
    >
        {#if entry.picture}
            <Picture
                src={entry.picture}
                alt=""
                loading="lazy"
                sizes="28px"
                box={1}
                class="size-full object-cover"
            />
        {:else}
            {getInitials(entry.name)}
        {/if}
    </span>
{/snippet}

{#snippet tools(entry: CommentEntry, root: boolean)}
    <LikeButton
        iconOnly
        label="{labels.like} ({entry.name})"
        count={entry.likes ?? 0}
        checked={entry.liked}
        onchange={(event) => onlike?.(entry, event.currentTarget.checked)}
        class="h-8 gap-1.5 border-transparent bg-transparent px-2.5 text-muted-foreground"
    />
    {#if author && root}
        <Button
            variant="ghost"
            size="sm"
            onclick={() => reply(entry)}
            class="text-muted-foreground [@media(scripting:none)]:hidden"
        >
            {labels.reply}
            <span class="sr-only">{entry.name}</span>
        </Button>
    {/if}
    {@render actions?.(entry)}
{/snippet}

{#snippet item(entry: CommentEntry, root: boolean)}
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
        data-entry={entry.id}
        data-added={added.includes(entry.id) || undefined}
        data-answering={answering?.id === entry.id || undefined}
        class="relative scroll-mt-4 scroll-mb-32 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:-inset-x-2.5 before:-top-2 before:-bottom-1 before:-z-1 before:rounded-xl before:bg-muted before:opacity-0 before:transition-opacity data-answering:before:opacity-100 motion-reduce:transition-none starting:data-added:-translate-y-2 starting:data-added:opacity-0"
    >
        {#if body}{@render body(entry)}{:else}{entry.text}{/if}
        {#snippet actions()}{@render tools(entry, root)}{/snippet}
    </Comment>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-drawer"
    data-aside={aside || undefined}
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        'group/drawer mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16',
        className,
    )}
>
    <div
        class="transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:group-data-aside/drawer:group-has-[:popover-open]/drawer:-translate-x-[min(13.75rem,50vw-22.5rem)]"
    >
        {@render children?.()}
        <button
            type="button"
            popovertarget="{uid}-panel"
            aria-haspopup="dialog"
            data-tlxk="comments-drawer-bar"
            class="group/bar sticky bottom-4 flex w-full cursor-pointer items-center gap-3 rounded-full border bg-card py-2.5 ps-3 pe-4 text-start text-sm text-card-foreground shadow-lg shadow-black/5 transition-[border-color,box-shadow] duration-300 outline-none not-first:mt-10 hover:border-foreground/25 hover:shadow-black/10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {#if people.length}
                <span aria-hidden="true" class="flex shrink-0 -space-x-1">
                    {#each people as entry (entry.name)}
                        {@render face(entry)}
                    {/each}
                </span>
            {/if}
            <span class="shrink-0 font-medium tabular-nums">
                {count}
                <span class="sr-only">{title}</span>
            </span>
            <span class="min-w-0 flex-1 truncate text-muted-foreground">
                {#if list.length}
                    <span class="text-foreground">{list[0].name}</span>
                    {list[0].text}
                {:else}
                    {labels.none}
                {/if}
            </span>
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                class="size-4 shrink-0 text-muted-foreground transition-[translate,rotate] duration-300 ease-out group-hover/bar:-translate-y-0.5 motion-reduce:transition-none sm:rotate-90 sm:group-hover/bar:translate-x-0.5 sm:group-hover/bar:translate-y-0"
            >
                <path d="m6 15 6-6 6 6" />
            </svg>
        </button>
    </div>

    <div
        bind:this={panel}
        id="{uid}-panel"
        popover="auto"
        role="dialog"
        tabindex="-1"
        aria-labelledby="{uid}-title"
        data-tlxk="comments-drawer-panel"
        ontoggle={(event) => {
            if (event.newState === 'open') {
                event.currentTarget.focus({ preventScroll: true });
            } else {
                answering = null;
            }
        }}
        class="fixed inset-x-0 top-auto bottom-0 m-0 h-[80dvh] max-h-none w-full max-w-none translate-y-full flex-col overflow-clip overscroll-contain rounded-t-3xl border bg-card text-card-foreground shadow-2xl transition-[translate,overlay,display] transition-discrete duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none open:flex open:translate-y-0 motion-reduce:transition-none sm:inset-y-3 sm:right-3 sm:left-auto sm:h-auto sm:w-[26rem] sm:translate-x-[calc(100%+1rem)] sm:translate-y-0 sm:rounded-3xl sm:open:translate-x-0 starting:open:translate-y-full sm:starting:open:translate-x-[calc(100%+1rem)] sm:starting:open:translate-y-0"
    >
        <div
            class="flex shrink-0 items-center justify-between gap-4 py-3 ps-5 pe-3"
        >
            <Heading as="h2" id="{uid}-title" class="mb-0 text-lg">
                {title}
                <span class="font-normal text-muted-foreground tabular-nums">
                    {count}
                </span>
            </Heading>
            <Button
                variant="ghost"
                size="icon-sm"
                popovertarget="{uid}-panel"
                popovertargetaction="hide"
                aria-label={labels.close}
                class="text-muted-foreground"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    aria-hidden="true"
                >
                    <path d="M6 6l12 12M18 6L6 18" />
                </svg>
            </Button>
        </div>
        <div
            data-tlxk="comments-drawer-list"
            class="relative isolate min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-3 pb-6 [scrollbar-width:thin]"
        >
            {#if list.length}
                <ol role="list" class="flex flex-col gap-6">
                    {#each list as entry (entry.id)}
                        {const replies = $derived(flatten(entry))}
                        <li>
                            {@render item(entry, true)}
                            {#if replies.length}
                                <ol
                                    role="list"
                                    class="mt-4 ms-12 flex flex-col gap-4 [--comment-avatar:1.75rem]"
                                >
                                    {#each replies as answer (answer.id)}
                                        <li>{@render item(answer, false)}</li>
                                    {/each}
                                </ol>
                            {/if}
                        </li>
                    {/each}
                </ol>
            {:else}
                <p class="text-muted-foreground">{labels.none}</p>
            {/if}
        </div>
        {#if author}
            <div
                data-tlxk="comments-drawer-write"
                class="shrink-0 border-t bg-card p-3"
            >
                {#if answering}
                    <p class="truncate pb-2 ps-2 text-sm text-muted-foreground">
                        {labels.replyTo}
                        <span class="font-medium text-foreground">
                            {answering.name}
                        </span>
                    </p>
                {/if}
                <CommentField
                    bind:ref={form}
                    label={answering
                        ? `${labels.replyTo} ${answering.name}`
                        : labels.write}
                    placeholder={answering ? labels.reply : labels.write}
                    sendLabel={labels.send}
                    cancelLabel={labels.cancel}
                    {maxlength}
                    {editor}
                    onsend={send}
                    oncancel={() => (answering = null)}
                />
            </div>
        {/if}
    </div>
</section>
