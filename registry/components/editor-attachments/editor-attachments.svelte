<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Editor } from '@tiptap/core';
    import type {
        Attachment,
        AttachmentRejection,
        EditorAttachments,
    } from './attachments.svelte.js';
    import type { FileKind } from './file-kind.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export type EditorAttachmentsProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>,
        HTMLDivElement
    > & {
        attachments: EditorAttachments;
        editor?: Editor;
        insertText?: string;
        insertLabel?: (attachment: Attachment) => string;
        removeLabel?: (attachment: Attachment) => string;
        downloadLabel?: (attachment: Attachment) => string;
        retryLabel?: string;
        statusLabel?: (attachment: Attachment) => string;
        rejectMessage?: (file: File, reason: AttachmentRejection) => string;
        /** What screen readers hear when a file starts uploading, is done or fails. */
        statusMessage?: (
            attachment: Attachment,
            phase: 'uploading' | 'done' | 'error',
        ) => string;
        fileIcon?: Snippet<[Attachment, FileKind]>;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { collapseOut } from '@/lib/collapse-out.js';
    import { formatFileSize } from '../file-dropzone/format-file-size.js';
    import { fileExtension, fileKind, fileKindPaths } from './file-kind.js';

    let {
        ref = $bindable(null),
        attachments,
        editor,
        insertText = 'Insert',
        insertLabel = (attachment) => `Insert ${attachment.name}`,
        removeLabel = (attachment) => `Remove ${attachment.name}`,
        downloadLabel = (attachment) => `Download ${attachment.name}`,
        retryLabel = 'Retry',
        statusLabel = (attachment) =>
            attachment.status === 'done'
                ? attachment.size
                    ? formatFileSize(attachment.size)
                    : ''
                : attachment.status === 'error'
                  ? 'Upload failed'
                  : attachment.optimizing
                    ? 'Optimizing…'
                    : `${Math.round(attachment.status)}%`,
        rejectMessage = (file, reason) =>
            ({
                type: `${file.name} is not an accepted file type.`,
                size: `${file.name} is larger than ${formatFileSize(attachments.options.maxFileSize)}.`,
                count: `${file.name} was left out. The limit is ${attachments.options.maxFiles} files.`,
                total: `${file.name} was left out. All files together may not exceed ${formatFileSize(attachments.options.maxTotalSize)}.`,
            })[reason],
        statusMessage = (attachment, phase) =>
            ({
                uploading: `Uploading ${attachment.name}…`,
                done: `${attachment.name} uploaded.`,
                error: `${attachment.name} failed to upload.`,
            })[phase],
        fileIcon,
        class: className,
        ...restProps
    }: EditorAttachmentsProps = $props();

    let dragging = $state(false);
    let announcement = $state('');

    // Plain values on purpose: they only remember what was announced last time.
    let phases: Record<string, 'uploading' | 'done' | 'error'> = {};
    let lastAnnouncement = '';
    let padded = false;

    $effect(() => {
        const next: typeof phases = {};
        const messages: string[] = [];

        for (const attachment of attachments.items) {
            const phase =
                typeof attachment.status === 'number'
                    ? 'uploading'
                    : attachment.status;
            const before = phases[attachment.id];

            next[attachment.id] = phase;

            // Restored files arrive as done and stay quiet.
            if (phase !== before && (before || phase === 'uploading')) {
                messages.push(statusMessage(attachment, phase));
            }
        }

        phases = next;

        if (messages.length) {
            const text = messages.join(' ');

            // The same words twice in a row would not be read again.
            padded = text === lastAnnouncement && !padded;
            announcement = padded ? `${text}\u00a0` : text;
            lastAnnouncement = text;
        }
    });

    async function remove(
        event: MouseEvent & { currentTarget: HTMLElement },
        attachment: Attachment,
    ) {
        const list = event.currentTarget.closest('ul');
        const index = attachments.items.indexOf(attachment);

        attachments.remove(attachment);

        if (event.detail > 0) {
            return;
        }

        await tick();

        const buttons = list?.querySelectorAll<HTMLElement>(
            'li:not([inert]) [data-attachment-remove]',
        );

        if (buttons?.length) {
            buttons[Math.min(index, buttons.length - 1)].focus();
        } else {
            editor?.commands.focus();
        }
    }

    function escapeAttribute(value: string) {
        return value
            .replaceAll('&', '&amp;')
            .replaceAll('"', '&quot;')
            .replaceAll('<', '&lt;');
    }

    function startDrag(event: DragEvent, attachment: Attachment) {
        if (!event.dataTransfer || !attachment.source) {
            return;
        }

        event.dataTransfer.effectAllowed = 'copy';
        event.dataTransfer.setData('text/uri-list', attachment.source);
        event.dataTransfer.setData(
            'text/html',
            `<img src="${escapeAttribute(attachment.source)}" alt="${escapeAttribute(attachment.name)}">`,
        );
    }

    function dropFiles(event: DragEvent) {
        dragging = false;

        if (event.dataTransfer?.files.length) {
            event.preventDefault();
            attachments.add(event.dataTransfer.files);
        }
    }
</script>

<span role="status" data-tlxk="editor-attachments-status" class="sr-only">
    {announcement}
</span>

<div
    bind:this={ref}
    data-tlxk="editor-attachments"
    data-dragging={dragging || undefined}
    class={cn(
        'flex flex-col gap-3 not-has-[li]:hidden outline-2 -outline-offset-2 outline-transparent transition-[outline-color] data-dragging:outline-ring',
        className,
    )}
    ondragover={(event) => {
        if (event.dataTransfer?.types.includes('Files')) {
            event.preventDefault();
            dragging = true;
        }
    }}
    ondragleave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            dragging = false;
        }
    }}
    ondrop={dropFiles}
    {...restProps}
>
    <ul
        data-tlxk="editor-attachments-list"
        role={attachments.items.length ? undefined : 'presentation'}
        class="flex flex-wrap items-start gap-3 not-has-[li]:hidden"
    >
        {#each attachments.items as attachment (attachment.id)}
            <li
                out:collapseOut={{
                    axis: attachments.items.length ? 'x' : 'y',
                }}
                data-tlxk="editor-attachments-item"
                data-status={attachment.optimizing
                    ? 'optimizing'
                    : typeof attachment.status === 'number'
                      ? 'uploading'
                      : attachment.status}
                style:--progress={typeof attachment.status === 'number'
                    ? attachment.status / 100
                    : 1}
                class="group/item relative flex w-36 flex-col overflow-hidden rounded-xl bg-background text-xs shadow-xs ring-1 ring-foreground/10"
            >
                {#if attachment.image}
                    <button
                        type="button"
                        draggable="true"
                        disabled={!editor}
                        aria-label={insertLabel(attachment)}
                        title={insertText}
                        class="group/tile relative h-24 w-36 overflow-hidden bg-muted outline-none after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-(--progress) after:bg-primary after:transition-transform group-data-[status=done]/item:after:hidden group-data-[status=optimizing]/item:after:scale-x-100 motion-safe:group-data-[status=optimizing]/item:after:animate-pulse group-data-[status=error]/item:after:bg-destructive focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset enabled:cursor-copy"
                        ondragstart={(event) => startDrag(event, attachment)}
                        onclick={() =>
                            editor
                                ?.chain()
                                .focus()
                                .insertAttachment(attachment)
                                .run()}
                    >
                        {#if attachment.thumbnail}
                            <img
                                src={attachment.thumbnail}
                                alt=""
                                width="144"
                                height="96"
                                class="size-full object-cover"
                                draggable="false"
                            />
                        {/if}
                        <span
                            aria-hidden="true"
                            class="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/55 font-medium text-white opacity-0 transition-opacity group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 group-disabled/tile:hidden"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="size-5"
                            >
                                <path
                                    d="M4 6h16M4 12h7M4 18h7M17 11v8m-4-4h8"
                                />
                            </svg>
                            {insertText}
                        </span>
                        <span
                            aria-hidden="true"
                            class="absolute bottom-1.5 left-1.5 grid size-5 place-items-center rounded-full bg-background/90 text-foreground shadow-sm ring-1 ring-foreground/10 transition-opacity group-hover/tile:opacity-0 group-focus-visible/tile:opacity-0 group-disabled/tile:hidden"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.5"
                                stroke-linecap="round"
                                class="size-3"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </span>
                    </button>
                {:else}
                    {const kind = $derived(fileKind(attachment))}
                    <span
                        aria-hidden="true"
                        class="relative flex h-24 w-36 flex-col items-center justify-center gap-1 overflow-hidden text-muted-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-(--progress) after:bg-primary after:transition-transform group-data-[status=done]/item:after:hidden group-data-[status=optimizing]/item:after:scale-x-100 motion-safe:group-data-[status=optimizing]/item:after:animate-pulse group-data-[status=error]/item:after:bg-destructive"
                    >
                        {#if fileIcon}
                            {@render fileIcon(attachment, kind)}
                        {:else}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                data-kind={kind}
                                class="size-7"
                            >
                                {#each fileKindPaths[kind] as path (path)}
                                    <path d={path} />
                                {/each}
                            </svg>
                        {/if}
                        <span class="font-medium uppercase">
                            {fileExtension(attachment).slice(0, 4)}
                        </span>
                    </span>
                {/if}

                <Button
                    variant="outline"
                    size="icon-xs"
                    data-attachment-remove
                    aria-label={removeLabel(attachment)}
                    class="absolute top-1.5 right-1.5 rounded-full bg-background/90 shadow-sm"
                    onclick={(
                        event: MouseEvent & { currentTarget: HTMLElement },
                    ) => remove(event, attachment)}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                </Button>

                <span
                    data-tlxk="editor-attachments-caption"
                    class="flex flex-1 flex-col gap-0.5 bg-muted px-2.5 py-2"
                >
                    <span class="flex items-center gap-1">
                        <span
                            class="min-w-0 flex-1 truncate font-medium"
                            title={attachment.name}
                        >
                            {attachment.name}
                        </span>
                        {#if attachment.status === 'done' && attachment.url}
                            <Button
                                href={attachment.url}
                                download={attachment.name}
                                variant="ghost"
                                size="icon-xs"
                                aria-label={downloadLabel(attachment)}
                                class="-me-1"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M12 4v12m-5-5 5 5 5-5M5 20h14" />
                                </svg>
                            </Button>
                        {/if}
                    </span>
                    <span
                        class="flex items-center gap-1 text-muted-foreground tabular-nums group-data-[status=error]/item:text-destructive"
                    >
                        {statusLabel(attachment)}
                        {#if attachment.status === 'error'}
                            <Button
                                variant="link"
                                size="xs"
                                class="h-auto px-0"
                                onclick={() => attachments.retry(attachment)}
                            >
                                {retryLabel}
                            </Button>
                        {/if}
                    </span>
                </span>
            </li>
        {/each}
    </ul>

    {#if attachments.rejected.length}
        <ul
            role="alert"
            data-tlxk="editor-attachments-errors"
            class="flex flex-col gap-1 text-sm text-destructive"
        >
            {#each attachments.rejected as { file, reason }, index (index)}
                <li>{rejectMessage(file, reason)}</li>
            {/each}
        </ul>
    {/if}
</div>
