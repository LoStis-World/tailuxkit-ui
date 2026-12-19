<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FileDropzoneRejection = 'type' | 'size' | 'count';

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
        onchange,
        'aria-describedby': describedBy,
        class: className,
        ...restProps
    }: FileDropzoneProps = $props();

    const limit = $derived(multiple ? maxFiles : 1);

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
    }

    function removeFile(file: File) {
        files = files.filter((known) => known !== file);
        errors = [];
        message = changeMessage(files);
        submitFiles();
        ref?.focus();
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
            {#each files as file (file)}
                <li
                    data-tlxk="file-dropzone-file"
                    class="flex items-center gap-3 rounded-xl border p-2 motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:starting:-translate-y-1 motion-safe:starting:opacity-0"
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
                        </span>
                    </span>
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
</div>
