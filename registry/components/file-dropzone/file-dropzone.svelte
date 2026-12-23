<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FileDropzoneRejection = 'type' | 'size' | 'count';
    export type FileDropzoneStatus = number | 'done' | 'error';
    export type FileDropzoneEdit = {
        files: File[];
        index: number;
        replace: (next: File[]) => void;
        cancel: () => void;
    };

    export type FileDropzoneProps = WithElementRef<
        Omit<
            HTMLInputAttributes,
            'type' | 'value' | 'files' | 'children' | 'title'
        >,
        HTMLInputElement
    > & {
        files?: File[];
        maxSize?: number;
        maxFiles?: number;
        title?: string;
        hint?: string;
        removeLabel?: (file: File) => string;
        rejectMessage?: (file: File, reason: FileDropzoneRejection) => string;
        changeMessage?: (files: File[]) => string;
        status?: (file: File) => FileDropzoneStatus | undefined;
        statusLabel?: (status: FileDropzoneStatus) => string;
        statusMessage?: (done: number, failed: number, total: number) => string;
        retryLabel?: string;
        onretry?: (file: File) => void;
        onremove?: (file: File) => void;
        onedit?: (edit: FileDropzoneEdit) => void;
        editOnAdd?: boolean;
        editable?: (file: File) => boolean;
        editLabel?: (file: File) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { formatFileSize } from './format-file-size.js';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        files = $bindable([]),
        id = `${uid}-input`,
        accept,
        multiple = false,
        maxSize = Infinity,
        maxFiles = Infinity,
        disabled = false,
        title = multiple
            ? 'Drop files here or click to choose'
            : 'Drop a file here or click to choose',
        hint,
        removeLabel = (file) => `Remove ${file.name}`,
        rejectMessage = (file, reason) =>
            ({
                type: `${file.name} is not an accepted file type.`,
                size: `${file.name} is larger than ${formatFileSize(maxSize)}.`,
                count: `${file.name} was left out. The limit is ${limit === 1 ? '1 file' : `${limit} files`}.`,
            })[reason],
        changeMessage = (files) =>
            files.length === 1
                ? '1 file chosen'
                : `${files.length} files chosen`,
        status,
        statusLabel = (status) =>
            status === 'done'
                ? 'Uploaded'
                : status === 'error'
                  ? 'Upload failed'
                  : `${Math.round(status)}%`,
        statusMessage = (done, failed, total) =>
            `${done} of ${total} uploaded${failed ? `, ${failed} failed` : ''}`,
        retryLabel = 'Try again',
        onretry,
        onremove,
        onedit,
        editOnAdd = false,
        editable = (file) =>
            file.type.startsWith('image/') && file.type !== 'image/gif',
        editLabel = (file) => `Edit ${file.name}`,
        onchange,
        'aria-describedby': describedBy,
        class: className,
        ...restProps
    }: FileDropzoneProps = $props();

    const limit = $derived(multiple ? maxFiles : 1);
    const states = $derived(files.map((file) => status?.(file)));
    const done = $derived(states.filter((state) => state === 'done').length);
    const failed = $derived(states.filter((state) => state === 'error').length);

    let dragging = $state(false);
    let errors = $state<string[]>([]);
    let message = $state('');

    function isAccepted(file: File) {
        if (!accept) {
            return true;
        }

        return accept.split(',').some((entry) => {
            const rule = entry.trim().toLowerCase();

            if (rule.startsWith('.')) {
                return file.name.toLowerCase().endsWith(rule);
            }

            return rule.endsWith('/*')
                ? file.type.startsWith(rule.slice(0, -1))
                : file.type === rule;
        });
    }

    function isSame(a: File, b: File) {
        return (
            a.name === b.name &&
            a.size === b.size &&
            a.lastModified === b.lastModified
        );
    }

    function submitFiles() {
        if (!ref) {
            return;
        }

        const transfer = new DataTransfer();

        files.forEach((file) => transfer.items.add(file));
        ref.files = transfer.files;
    }

    function addFiles(added: File[]) {
        const next = multiple ? [...files] : [];
        const known = [...files];
        const rejected: string[] = [];

        for (const file of added) {
            if (next.some((known) => isSame(known, file))) {
                continue;
            }

            if (!isAccepted(file)) {
                rejected.push(rejectMessage(file, 'type'));
            } else if (file.size > maxSize) {
                rejected.push(rejectMessage(file, 'size'));
            } else if (next.length >= limit) {
                rejected.push(rejectMessage(file, 'count'));
            } else {
                next.push(file);
            }
        }

        files = next.length ? next : files;
        errors = rejected;
        message = changeMessage(files);
        submitFiles();

        const fresh = files.filter(
            (file) => !known.includes(file) && canEdit(file),
        );

        if (editOnAdd && fresh.length) {
            editFiles(fresh, 0, known);
        }
    }

    function removeFile(file: File) {
        files = files.filter((known) => known !== file);
        errors = [];
        message = changeMessage(files);
        submitFiles();
        ref?.focus();
        onremove?.(file);
    }

    function canEdit(file: File) {
        const state = status?.(file);

        return editable(file) && (state === undefined || state === 'error');
    }

    function editFiles(chosen: File[], index = 0, before = files) {
        onedit?.({
            files: chosen,
            index,
            replace(next) {
                files = files.map(
                    (known) => next[chosen.indexOf(known)] ?? known,
                );
                submitFiles();
            },
            cancel() {
                files = before;
                message = changeMessage(files);
                submitFiles();
            },
        });
    }

    function handleChange(
        event: Event & { currentTarget: EventTarget & HTMLInputElement },
    ) {
        const added = [...(event.currentTarget.files ?? [])];

        if (added.length) {
            addFiles(added);
        } else {
            submitFiles();
        }

        onchange?.(event);
    }

    function watchReset(input: HTMLInputElement) {
        const form = input.form;
        const clear = () => {
            files = [];
            errors = [];
            message = '';
        };

        form?.addEventListener('reset', clear);

        return () => form?.removeEventListener('reset', clear);
    }

    function showPreview(file: File) {
        return (image: HTMLImageElement) => {
            const url = URL.createObjectURL(file);

            image.src = url;

            return () => URL.revokeObjectURL(url);
        };
    }
</script>

<div
    data-tlxk="file-dropzone"
    class={cn('flex w-full flex-col gap-3', className)}
>
    <div
        data-dragging={dragging ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        class="relative flex flex-col items-center gap-1 rounded-2xl border border-dashed border-muted-foreground/50 bg-input/30 px-6 py-8 text-center transition-colors has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50 has-[input[aria-invalid=true]]:border-destructive has-[input:not(:disabled):hover]:bg-input/50 data-disabled:opacity-50 data-dragging:border-solid data-dragging:border-primary data-dragging:bg-primary/10"
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="mb-2 size-6 text-muted-foreground"
        >
            <path
                d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.500V16"
            />
            <path
                d="M12 15V4m0 0L7.5 8.500M12 4l4.5 4.5"
                class={cn(
                    'motion-safe:transition-[translate] motion-safe:duration-300',
                    dragging && 'motion-safe:-translate-y-0.5',
                )}
            />
        </svg>
        <label for={id} class="text-sm font-medium">{title}</label>
        {#if hint}
            <p id="{uid}-hint" class="text-sm text-muted-foreground">{hint}</p>
        {/if}
        <input
            bind:this={ref}
            {@attach watchReset}
            {id}
            {...restProps}
            type="file"
            {accept}
            {multiple}
            {disabled}
            aria-describedby={[
                describedBy,
                hint && `${uid}-hint`,
                errors.length && `${uid}-errors`,
            ]
                .filter(Boolean)
                .join(' ') || undefined}
            onchange={handleChange}
            ondragenter={() => (dragging = true)}
            ondragleave={() => (dragging = false)}
            ondrop={() => (dragging = false)}
            class="absolute inset-0 size-full cursor-pointer rounded-2xl opacity-0 file:cursor-pointer disabled:cursor-not-allowed"
        />
    </div>

    <div id="{uid}-errors" role="alert" class="contents">
        {#if errors.length}
            <ul
                role="list"
                class="flex flex-col gap-1 text-sm text-destructive"
            >
                {#each errors as error, index (index)}
                    <li>{error}</li>
                {/each}
            </ul>
        {/if}
    </div>

    {#if files.length}
        <ul role="list" class="flex flex-col gap-2">
            {#each files as file, index (file)}
                {const state = $derived(states[index])}
                <li
                    data-tlxk="file-dropzone-file"
                    data-status={typeof state === 'number'
                        ? 'uploading'
                        : state}
                    style:--progress="{state === 'done'
                        ? 100
                        : typeof state === 'number'
                          ? Math.min(100, Math.max(0, state))
                          : 0}%"
                    class="group/file relative isolate flex items-center gap-3 overflow-clip rounded-xl border p-2 before:absolute before:inset-0 before:-z-1 before:bg-primary/15 before:transition-[clip-path,opacity] before:duration-300 before:ease-out before:[clip-path:inset(0_calc(100%-var(--progress))_0_0)] data-[status=done]:before:opacity-0 data-[status=done]:before:delay-300 data-[status=error]:border-destructive/60 motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:starting:-translate-y-1 motion-safe:starting:opacity-0"
                >
                    <span
                        aria-hidden="true"
                        class="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted text-[0.625rem] font-medium text-muted-foreground uppercase"
                    >
                        {#if file.type.startsWith('image/')}
                            <img
                                {@attach showPreview(file)}
                                alt=""
                                class="size-full object-cover"
                            />
                        {:else}
                            {file.name.includes('.')
                                ? file.name.split('.').pop()?.slice(0, 4)
                                : ''}
                        {/if}
                    </span>
                    <span class="flex min-w-0 flex-1 flex-col text-sm">
                        <span class="truncate font-medium">{file.name}</span>
                        <span class="text-muted-foreground tabular-nums">
                            {formatFileSize(file.size)}
                            {#if state !== undefined}
                                <span aria-hidden="true">·</span>
                                {#if typeof state === 'number'}
                                    <span
                                        role="progressbar"
                                        aria-label={file.name}
                                        aria-valuenow={Math.round(state)}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                        class="text-foreground"
                                    >
                                        {statusLabel(state)}
                                    </span>
                                {:else}
                                    <span
                                        class="text-foreground group-data-[status=error]/file:text-destructive"
                                    >
                                        {statusLabel(state)}
                                    </span>
                                {/if}
                            {/if}
                        </span>
                    </span>
                    {#if state === 'error' && onretry}
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            {disabled}
                            onclick={() => onretry(file)}
                        >
                            {retryLabel}
                            <span class="sr-only">{file.name}</span>
                        </Button>
                    {/if}
                    {#if onedit && canEdit(file)}
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            {disabled}
                            aria-label={editLabel(file)}
                            onclick={() => {
                                const chosen = files.filter(canEdit);

                                editFiles(chosen, chosen.indexOf(file));
                            }}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path
                                    d="m13.5 6.5 4 4M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16z"
                                />
                            </svg>
                        </Button>
                    {/if}
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        {disabled}
                        aria-label={removeLabel(file)}
                        onclick={() => removeFile(file)}
                    >
                        <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            aria-hidden="true"
                            class="size-3"
                        >
                            <path d="m2 2 8 8m0-8-8 8" />
                        </svg>
                    </Button>
                </li>
            {/each}
        </ul>
    {/if}
    <span aria-live="polite" class="sr-only">{message}</span>
    <span aria-live="polite" class="sr-only">
        {done || failed ? statusMessage(done, failed, files.length) : ''}
    </span>
</div>
