<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentEntry = {
        id: string;
        name: string;
        text: string;
        picture?: PictureSource;
        href?: string;
        badge?: string;
        time?: string;
        dateTime?: string;
        edited?: boolean;
        likes?: number;
        liked?: boolean;
        vote?: -1 | 0 | 1;
        replies?: CommentEntry[];
    };

    export type CommentProps = WithElementRef<HTMLAttributes<HTMLElement>> &
        Pick<
            CommentEntry,
            | 'name'
            | 'picture'
            | 'href'
            | 'badge'
            | 'time'
            | 'dateTime'
            | 'edited'
        > & {
            text?: string;
            to?: string;
            toLabel?: string;
            editedLabel?: string;
            highlight?: boolean;
            highlightLabel?: string;
            avatar?: Snippet;
            headerActions?: Snippet;
            actions?: Snippet;
        };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getInitials } from '@/lib/get-initials.js';
    import { Badge } from '@/components/ui/badge';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        name,
        text,
        picture,
        href,
        badge,
        time,
        dateTime,
        edited = false,
        to,
        toLabel = 'to',
        editedLabel = 'edited',
        highlight = false,
        highlightLabel = 'Top comment',
        avatar,
        headerActions,
        actions,
        children,
        class: className,
        ...restProps
    }: CommentProps = $props();

    const uid = $props.id();
</script>

<article
    bind:this={ref}
    data-tlxk="comment"
    data-highlight={highlight || undefined}
    aria-labelledby="{uid}-name"
    {...restProps}
    class={cn(
        'group/comment grid grid-cols-[var(--comment-avatar,2.25rem)_minmax(0,1fr)] gap-x-(--comment-gap,0.75rem)',
        className,
    )}
>
    <span
        data-tlxk="comment-avatar"
        aria-hidden="true"
        class="grid size-(--comment-avatar,2.25rem) place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] text-xs font-semibold text-black/70 dark:bg-[oklch(0.34_0_0)] dark:text-white/80 group-data-highlight/comment:outline-2 group-data-highlight/comment:outline-offset-2 group-data-highlight/comment:outline-primary [&_img]:size-full [&_img]:object-cover"
    >
        {#if avatar}
            {@render avatar()}
        {:else if picture}
            <Picture src={picture} alt="" loading="lazy" sizes="48px" box={1} />
        {:else}
            {getInitials(name)}
        {/if}
    </span>
    <div class="min-w-0">
        <div class="flex items-start gap-2">
            <p
                class="flex min-w-0 flex-1 min-h-(--comment-avatar,2.25rem) flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-muted-foreground"
            >
                <svelte:element
                    this={href ? 'a' : 'span'}
                    id="{uid}-name"
                    {href}
                    class="rounded-sm font-medium text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&[href]]:hover:underline"
                >
                    {name}
                </svelte:element>
                {#if badge}
                    <Badge variant="secondary">{badge}</Badge>
                {/if}
                {#if highlight}
                    <Badge variant="outline" class="border-primary/50">
                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            class="text-primary"
                        >
                            <path
                                d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9Z"
                            />
                        </svg>
                        {highlightLabel}
                    </Badge>
                {/if}
                {#if to}
                    <span>{toLabel} {to}</span>
                {/if}
                {#if time}
                    <time datetime={dateTime}>{time}</time>
                {/if}
                {#if edited}
                    <span>({editedLabel})</span>
                {/if}
            </p>
            {#if headerActions}
                <div
                    data-tlxk="comment-header-actions"
                    class="-me-2 flex min-h-(--comment-avatar,2.25rem) shrink-0 items-center"
                >
                    {@render headerActions()}
                </div>
            {/if}
        </div>
        <div
            data-tlxk="comment-text"
            class="text-pretty wrap-anywhere whitespace-pre-line has-[>*]:whitespace-normal"
        >
            {#if children}
                {@render children()}
            {:else}
                {text}
            {/if}
        </div>
        {#if actions}
            <div
                data-tlxk="comment-actions"
                class="-ms-2.5 mt-1 flex flex-wrap items-center gap-1"
            >
                {@render actions()}
            </div>
        {/if}
    </div>
</article>
