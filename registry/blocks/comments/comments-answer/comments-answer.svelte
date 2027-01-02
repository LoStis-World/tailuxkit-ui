<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { CommentEntry } from '@/components/comment';
    import type { CommentFieldEditor } from '@/components/comment-field';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentsAnswerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        question?: CommentEntry;
        answers?: CommentEntry[];
        accepted?: string | null;
        canAccept?: boolean;
        author?: Pick<CommentEntry, 'name' | 'picture'> | null;
        maxlength?: number;
        body?: Snippet<[CommentEntry]>;
        headerActions?: Snippet<[CommentEntry]>;
        actions?: Snippet<[CommentEntry]>;
        editor?: Snippet<[CommentFieldEditor]>;
        onsend?: (
            text: string,
        ) => CommentEntry | void | Promise<CommentEntry | void>;
        onvote?: (comment: CommentEntry, vote: -1 | 0 | 1) => void;
        onaccept?: (comment: CommentEntry | null) => void;
        labels?: {
            write: string;
            answers: string;
            accept: string;
            undo: string;
            accepted: string;
            vote: string;
            send: string;
            cancel: string;
            now: string;
            none: string;
        };
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cubicOut } from 'svelte/easing';
    import { prefersReducedMotion } from 'svelte/motion';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Comment } from '@/components/comment';
    import { CommentField } from '@/components/comment-field';
    import { Heading } from '@/components/heading';
    import { VoteButtons } from '@/components/vote-buttons';

    let {
        ref = $bindable(null),
        title = 'Why does my glaze pull back from the rim?',
        question = {
            id: 'question',
            name: 'Imre Halasz',
            time: '2 days ago',
            dateTime: '2026-10-10T14:00',
            text: 'Same clay, same bucket, same kiln. The test tiles came out perfect, and every single bowl has a bare ring at the top. What am I missing?',
            likes: 12,
        },
        answers = [
            {
                id: '1',
                name: 'Tomas Reyes',
                time: '2 days ago',
                dateTime: '2026-10-10T15:20',
                text: 'Check how thick it went on. Above two millimeters mine lets go of the rim no matter how clean the bowl is.',
                likes: 7,
            },
            {
                id: '2',
                name: 'Noor Aziz',
                badge: 'Studio',
                time: 'yesterday',
                dateTime: '2026-10-11T09:40',
                text: 'Dust. Tiles go straight from the shelf into the bucket, bowls stand around for a week. Wipe the rim with a damp sponge, wait ten minutes, then dip.',
                likes: 19,
            },
            {
                id: '3',
                name: 'Petra Lund',
                time: 'yesterday',
                dateTime: '2026-10-11T11:05',
                text: 'Hand cream does the same, by the way. Ask me how I know.',
                likes: 15,
            },
        ],
        accepted = $bindable(null),
        canAccept = true,
        author = { name: 'Sanne Vos' },
        maxlength = 4000,
        body,
        headerActions,
        actions,
        editor,
        onsend,
        onvote,
        onaccept,
        labels = {
            write: 'Write an answer',
            answers: 'Answers',
            accept: 'This solved it',
            undo: 'Undo',
            accepted: 'Solved it',
            vote: 'Vote',
            send: 'Send',
            cancel: 'Cancel',
            now: 'just now',
            none: 'No answers yet.',
        },
        class: className,
        ...restProps
    }: CommentsAnswerProps = $props();

    const uid = $props.id();

    let list = $derived(answers);
    let added = $state<string[]>([]);

    const solution = $derived(list.find((entry) => entry.id === accepted));
    const ordered = $derived(
        solution
            ? [solution, ...list.filter((entry) => entry !== solution)]
            : list,
    );

    function settle(
        _node: Element,
        { from, to }: { from: DOMRect; to: DOMRect },
    ) {
        const y = from.top - to.top;

        return {
            duration: prefersReducedMotion.current ? 0 : 650,
            easing: cubicOut,
            css: (_t: number, u: number) => `translate: 0 ${y * u}px;`,
        };
    }

    async function accept(entry: CommentEntry) {
        const next = accepted === entry.id ? null : entry;

        accepted = next?.id ?? null;
        onaccept?.(next);
        await tick();
        ref?.querySelector<HTMLElement>(
            `[data-accept="${CSS.escape(entry.id)}"]`,
        )?.focus({ preventScroll: true });
    }

    async function send(text: string) {
        const before = answers;
        const entry = (await onsend?.(text)) ?? {
            id: crypto.randomUUID(),
            name: author?.name ?? '',
            picture: author?.picture,
            time: labels.now,
            text,
        };

        if (answers === before) {
            added = [...added, entry.id];
            list = [...list, entry];
        }
    }
</script>

{#snippet tools(entry: CommentEntry, isAnswer: boolean)}
    <VoteButtons
        label="{labels.vote} ({entry.name})"
        score={entry.likes ?? 0}
        value={entry.vote}
        roll
        onvote={(vote) => onvote?.(entry, vote)}
        class="ms-1 h-8 border-transparent bg-transparent"
    />
    {#if canAccept && isAnswer}
        <Button
            variant="ghost"
            size="sm"
            data-accept={entry.id}
            onclick={() => accept(entry)}
            class="text-muted-foreground [@media(scripting:none)]:hidden"
        >
            {accepted === entry.id ? labels.undo : labels.accept}
            <span class="sr-only">({entry.name})</span>
        </Button>
    {/if}
    {@render actions?.(entry)}
{/snippet}

{#snippet item(entry: CommentEntry, isAnswer: boolean)}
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
        {#snippet actions()}{@render tools(entry, isAnswer)}{/snippet}
    </Comment>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="comments-answer"
    data-solved={solution ? '' : undefined}
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        'group/answer @container mx-auto w-full max-w-2xl px-4 py-12 [--corner:calc(var(--radius)*2)] sm:px-6 sm:py-16',
        className,
    )}
>
    <div
        data-tlxk="comments-answer-question"
        class="relative z-10 rounded-(--corner) border bg-card p-5 pb-4 text-card-foreground transition-[border-radius] duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-solved/answer:rounded-b-none motion-reduce:transition-none @lg:p-6 @lg:pb-4"
    >
        <Heading as="h2" id="{uid}-title" class="mb-5">{title}</Heading>
        {@render item(question, false)}
    </div>

    <h3 class="sr-only">{labels.answers}</h3>
    {#if ordered.length}
        <ol role="list" class="flex flex-col">
            {#each ordered as entry (entry.id)}
                <li
                    animate:settle
                    data-tlxk="comments-answer-item"
                    data-accepted={entry === solution ? '' : undefined}
                    data-added={added.includes(entry.id) || undefined}
                    class="relative mt-3 rounded-(--corner) border bg-card p-5 pb-4 text-card-foreground transition-[border-radius,background-color,border-color,opacity] duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] data-accepted:z-20 data-accepted:-mt-px data-accepted:mb-5 data-accepted:rounded-t-none data-accepted:border-primary data-accepted:bg-[color-mix(in_oklab,var(--primary)_8%,var(--card))] data-accepted:pt-8 motion-reduce:transition-none @lg:px-6 starting:data-added:opacity-0"
                >
                    {#if entry === solution}
                        <p
                            data-tlxk="comments-answer-badge"
                            class="absolute top-0 left-5 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-full bg-primary py-1 ps-2 pe-3 text-sm font-medium text-primary-foreground transition-[scale,opacity] delay-300 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none @lg:left-6 starting:scale-75 starting:opacity-0"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="3"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-3.5"
                            >
                                <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                            {labels.accepted}
                        </p>
                    {/if}
                    {@render item(entry, true)}
                </li>
            {/each}
        </ol>
    {:else}
        <p class="mt-6 text-muted-foreground">{labels.none}</p>
    {/if}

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
            onsend={send}
            class="mt-6"
        />
    {/if}
</section>
