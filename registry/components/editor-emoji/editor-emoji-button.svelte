<script lang="ts" module>
    import type { Editor } from '@tiptap/core';
    import type { ButtonProps } from '@/components/ui/button';
    import type { EditorEmojiProps } from './editor-emoji.svelte';
    import type { EditorEmoji, EmojiItem } from './emoji.svelte.js';

    export type EditorEmojiButtonProps = ButtonProps & {
        emoji: EditorEmoji;
        editor?: Editor;
        open?: boolean;
        label?: string;
        tooltipDelay?: number;
        pickerProps?: Omit<EditorEmojiProps, 'emoji' | 'editor'>;
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import * as Popover from '@/components/ui/popover';
    import { Tooltip } from '../tooltip/index.js';
    import Picker from './editor-emoji.svelte';

    let {
        emoji,
        editor,
        open = $bindable(false),
        label = 'Emoji',
        tooltipDelay = 100,
        pickerProps,
        variant = 'ghost',
        size = 'icon',
        children,
        ...restProps
    }: EditorEmojiButtonProps = $props();

    let backToText = false;

    function picked(item: EmojiItem, event: MouseEvent) {
        pickerProps?.onpick?.(item, event);

        if (event.detail > 0) {
            backToText = true;
            open = false;
        }
    }
</script>

{#snippet button(props: Record<string, unknown>)}
    <Button
        {...restProps}
        {...props}
        data-tlxk="editor-emoji-button"
        {variant}
        {size}
        aria-label={children ? undefined : label}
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
            <circle cx="12" cy="12" r="9" />
            <path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0" />
        </svg>
        {@render children?.()}
    </Button>
{/snippet}

<Popover.Root bind:open>
    <Popover.Trigger>
        {#snippet child({ props })}
            {#if children}
                {@render button(props)}
            {:else}
                <Tooltip text={label} delay={tooltipDelay} arrow={false}>
                    {#snippet trigger({ props: tip })}
                        {@render button({ ...tip, ...props })}
                    {/snippet}
                </Tooltip>
            {/if}
        {/snippet}
    </Popover.Trigger>
    <Popover.Content
        align="start"
        class="w-[min(24rem,calc(100vw-1rem))] gap-0 p-3"
        onOpenAutoFocus={(event) => {
            if (matchMedia('(pointer: coarse)').matches) {
                event.preventDefault();
            }
        }}
        onCloseAutoFocus={(event) => {
            if (backToText) {
                event.preventDefault();
                backToText = false;
            }
        }}
    >
        <Picker {...pickerProps} {emoji} {editor} onpick={picked} />
    </Popover.Content>
</Popover.Root>
