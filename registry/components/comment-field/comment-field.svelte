<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLFormAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CommentFieldEditor = {
        value: string;
        label: string;
        placeholder: string;
        busy: boolean;
        write: (value: string) => void;
    };

    export type CommentFieldProps = WithElementRef<
        Omit<HTMLFormAttributes, 'children'>,
        HTMLFormElement
    > & {
        value?: string;
        field?: string;
        author?: string;
        picture?: PictureSource;
        label?: string;
        placeholder?: string;
        sendLabel?: string;
        cancelLabel?: string;
        errorLabel?: string;
        sentLabel?: string;
        maxlength?: number;
        avatar?: Snippet;
        tools?: Snippet;
        editor?: Snippet<[CommentFieldEditor]>;
        onsend?: (value: string) => unknown;
        oncancel?: () => void;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getInitials } from '@/lib/get-initials.js';
    import { Button } from '@/components/ui/button';
    import { Textarea } from '@/components/ui/textarea';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        value = $bindable(''),
        field = 'comment',
        author,
        picture,
        label = 'Your comment',
        placeholder = 'Write a comment',
        sendLabel = 'Send',
        cancelLabel = 'Cancel',
        errorLabel = 'That did not go through. Your text is still here, so try again.',
        sentLabel = 'Comment sent',
        maxlength,
        avatar,
        tools,
        editor,
        onsend,
        oncancel,
        onsubmit,
        class: className,
        ...restProps
    }: CommentFieldProps = $props();

    const uid = $props.id();

    let open = $state(false);
    let busy = $state(false);
    let status = $state<'sent' | 'failed'>();

    function write(next: string) {
        value = next;
        open = true;
        status = undefined;
    }

    function close() {
        open = false;
        ref?.focus({ preventScroll: true });
    }

    function cancel() {
        value = '';
        status = undefined;
        close();
        oncancel?.();
    }

    async function submit(
        event: SubmitEvent & { currentTarget: EventTarget & HTMLFormElement },
    ) {
        onsubmit?.(event);

        if (!value.trim() || busy) {
            event.preventDefault();

            return;
        }

        if (!onsend || event.defaultPrevented) {
            return;
        }

        event.preventDefault();
        busy = true;
        status = undefined;

        try {
            await onsend(value.trim());
            value = '';
            status = 'sent';
            close();
        } catch {
            status = 'failed';
        } finally {
            busy = false;
        }
    }

    function shortcut(event: KeyboardEvent) {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            event.stopPropagation();
            ref?.requestSubmit();
        }
    }
</script>

<form
    bind:this={ref}
    data-tlxk="comment-field"
    data-open={open || undefined}
    tabindex="-1"
    aria-label={label}
    {...restProps}
    onsubmit={submit}
    onkeydowncapture={shortcut}
    onfocusin={(event) => {
        if (event.target !== event.currentTarget) {
            open = true;
        }
    }}
    onfocusout={(event) => {
        const next = event.relatedTarget as Node | null;

        if (!editor && !value && !event.currentTarget.contains(next)) {
            open = false;
        }
    }}
    class={cn(
        'group/comment-field grid gap-x-(--comment-gap,0.75rem) outline-none has-data-[tlxk=comment-field-avatar]:grid-cols-[var(--comment-avatar,2.25rem)_minmax(0,1fr)]',
        className,
    )}
>
    {#if avatar || picture || author}
        <span
            data-tlxk="comment-field-avatar"
            aria-hidden="true"
            class="mt-[calc((2.75rem-var(--comment-avatar,2.25rem))/2)] grid size-(--comment-avatar,2.25rem) place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] text-xs font-semibold text-black/70 dark:bg-[oklch(0.34_0_0)] dark:text-white/80 [&_img]:size-full [&_img]:object-cover"
        >
            {#if avatar}
                {@render avatar()}
            {:else if picture}
                <Picture
                    src={picture}
                    alt=""
                    loading="lazy"
                    sizes="48px"
                    box={1}
                />
            {:else}
                {getInitials(author)}
            {/if}
        </span>
    {/if}
    <div
        data-tlxk="comment-field-box"
        class="min-w-0 rounded-xl border bg-card text-card-foreground transition-[border-color,box-shadow] duration-200 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50"
    >
        {#if editor && open}
            {@render editor({ value, label, placeholder, busy, write })}
            <input type="hidden" name={field} {value} />
        {:else}
            <Textarea
                bind:value
                name={field}
                rows={1}
                required
                aria-label={label}
                aria-describedby="{uid}-status"
                {placeholder}
                {maxlength}
                readonly={busy}
                oninput={() => write(value)}
                class="min-h-[2.625rem] rounded-[inherit] border-0 bg-transparent py-[0.5625rem] transition-[min-height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/comment-field:min-h-20 focus-visible:ring-0 motion-reduce:transition-none md:py-[0.6875rem] dark:bg-transparent"
            />
        {/if}
        <div
            data-tlxk="comment-field-footer"
            class="invisible h-0 overflow-clip opacity-0 transition-[height,opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [interpolate-size:allow-keywords] group-data-open/comment-field:visible group-data-open/comment-field:h-auto group-data-open/comment-field:opacity-100 motion-reduce:transition-none [@media(scripting:none)]:visible [@media(scripting:none)]:h-auto [@media(scripting:none)]:opacity-100"
        >
            <div class="flex flex-wrap items-center justify-end gap-2 p-2">
                {#if tools}
                    <div class="flex items-center gap-1">
                        {@render tools()}
                    </div>
                {/if}
                {#if maxlength && value.length > maxlength * 0.8}
                    <span
                        data-full={value.length >= maxlength || undefined}
                        class="text-sm text-muted-foreground tabular-nums data-full:text-destructive"
                    >
                        {value.length} / {maxlength}
                    </span>
                {/if}
                <Button
                    variant="ghost"
                    size="sm"
                    onclick={cancel}
                    disabled={busy}
                    class="ms-auto [@media(scripting:none)]:hidden"
                >
                    {cancelLabel}
                </Button>
                <Button type="submit" size="sm" disabled={busy}>
                    {sendLabel}
                </Button>
            </div>
        </div>
    </div>
    <p
        id="{uid}-status"
        aria-live="polite"
        data-status={status}
        class="sr-only data-[status=failed]:not-sr-only data-[status=failed]:col-start-[-2] data-[status=failed]:mt-2 data-[status=failed]:text-sm data-[status=failed]:text-destructive"
    >
        {#if status}
            {status === 'failed' ? errorLabel : sentLabel}
        {/if}
    </p>
</form>
