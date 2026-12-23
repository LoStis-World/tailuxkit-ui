<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { SavedAttachment } from './attachments.svelte.js';
    import type { FileKind } from './file-kind.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export type EditorAttachmentsViewProps = WithElementRef<
        HTMLAttributes<HTMLUListElement>,
        HTMLUListElement
    > & {
        files: SavedAttachment[];
        label?: string;
        download?: boolean;
        fileIcon?: Snippet<[SavedAttachment, FileKind]>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { formatFileSize } from '../file-dropzone/format-file-size.js';
    import { safeUrl } from './attachments.svelte.js';
    import {
        fileExtension,
        fileKind,
        fileKindPaths,
        isPicture,
    } from './file-kind.js';

    let {
        ref = $bindable(null),
        files,
        label = 'Attachments',
        download = true,
        fileIcon,
        class: className,
        ...restProps
    }: EditorAttachmentsViewProps = $props();

    function picture(file: SavedAttachment) {
        return isPicture(file)
            ? safeUrl(file.thumbnail ?? file.inline ?? file.url)
            : undefined;
    }
</script>

{#if files.length}
    <ul
        bind:this={ref}
        aria-label={label}
        {...restProps}
        data-tlxk="editor-attachments-view"
        class={cn('flex flex-wrap items-start gap-3', className)}
    >
        {#each files as file, index (index)}
            {const href = $derived(safeUrl(file.url))}
            {const src = $derived(picture(file))}
            <li
                class="group/item relative flex w-36 flex-col overflow-hidden rounded-xl bg-background text-xs shadow-xs ring-1 ring-foreground/10 has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
            >
                {#if src}
                    <img
                        {src}
                        alt=""
                        width="144"
                        height="96"
                        loading="lazy"
                        class="h-24 w-36 bg-muted object-cover"
                    />
                {:else}
                    {const kind = $derived(fileKind(file))}
                    <span
                        aria-hidden="true"
                        class="flex h-24 w-36 flex-col items-center justify-center gap-1 text-muted-foreground"
                    >
                        {#if fileIcon}
                            {@render fileIcon(file, kind)}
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
                            {fileExtension(file).slice(0, 4)}
                        </span>
                    </span>
                {/if}

                <span
                    class="flex flex-1 items-center gap-1 bg-muted px-2.5 py-2"
                >
                    <span class="flex min-w-0 flex-1 flex-col gap-0.5">
                        {#if href}
                            <a
                                {href}
                                download={download ? file.name : undefined}
                                title={file.name}
                                class="truncate font-medium outline-none after:absolute after:inset-0 hover:underline"
                            >
                                {file.name}
                            </a>
                        {:else}
                            <span
                                class="truncate font-medium"
                                title={file.name}
                            >
                                {file.name}
                            </span>
                        {/if}
                        {#if file.size !== undefined}
                            <span class="text-muted-foreground tabular-nums">
                                {formatFileSize(file.size)}
                            </span>
                        {/if}
                    </span>
                    {#if href && download}
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4 shrink-0 text-muted-foreground transition-colors group-hover/item:text-foreground"
                        >
                            <path d="M12 4v12m-5-5 5 5 5-5M5 20h14" />
                        </svg>
                    {/if}
                </span>
            </li>
        {/each}
    </ul>
{/if}
