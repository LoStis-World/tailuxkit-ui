<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Editor } from '@tiptap/core';
    import type { EditorEmoji } from './emoji.svelte.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export type EditorEmojiSuggestionsProps = WithElementRef<
        HTMLAttributes<HTMLUListElement>,
        HTMLUListElement
    > & {
        emoji: EditorEmoji;
        editor: Editor;
        label?: string;
    };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { pickSuggestion } from './extension.js';

    let {
        ref = $bindable(null),
        emoji,
        editor,
        label = 'Emoji suggestions',
        class: className,
        ...restProps
    }: EditorEmojiSuggestionsProps = $props();

    let moved = $state(0);

    const open = $derived(!!emoji.suggestion && emoji.suggestions.length > 0);

    const place = $derived.by(() => {
        void moved;

        if (!emoji.suggestion || editor.isDestroyed) {
            return '';
        }

        const caret = editor.view.coordsAtPos(emoji.suggestion.from);
        const below = window.innerHeight - caret.bottom > 280;

        return below
            ? `left: ${caret.left}px; top: ${caret.bottom + 6}px;`
            : `left: ${caret.left}px; bottom: ${window.innerHeight - caret.top + 6}px;`;
    });

    function show(node: HTMLUListElement) {
        node.showPopover?.();

        const stop = on(window, 'scroll', () => moved++, {
            capture: true,
            passive: true,
        });
        const stopResize = on(window, 'resize', () => moved++);
        const dom = editor.view.dom;

        return () => {
            stop();
            stopResize();
            dom.removeAttribute('aria-controls');
            dom.removeAttribute('aria-activedescendant');
        };
    }

    function describe() {
        const dom = editor.view.dom;
        dom.setAttribute('aria-controls', emoji.listboxId);
        dom.setAttribute(
            'aria-activedescendant',
            `${emoji.listboxId}-${emoji.highlighted}`,
        );
    }
</script>

{#if open}
    <ul
        bind:this={ref}
        {...restProps}
        {@attach show}
        {@attach describe}
        id={emoji.listboxId}
        role="listbox"
        aria-label={label}
        popover="manual"
        data-tlxk="editor-emoji-suggestions"
        style={place}
        class={cn(
            'fixed inset-auto m-0 flex w-72 flex-col overflow-y-auto rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-lg',
            className,
        )}
    >
        {#each emoji.suggestions as item, index (item.id)}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <li
                id="{emoji.listboxId}-{index}"
                role="option"
                aria-selected={index === emoji.highlighted}
                class="flex cursor-default items-center gap-2.5 rounded-lg px-2 py-1.5 aria-selected:bg-accent aria-selected:text-accent-foreground"
                onpointerdown={(event) => event.preventDefault()}
                onpointermove={() => (emoji.highlighted = index)}
                onclick={() => pickSuggestion(editor, emoji, item)}
            >
                {#if item.src}
                    <img src={item.src} alt="" class="size-5" />
                {:else}
                    <span
                        aria-hidden="true"
                        class="w-5 text-center text-lg leading-none"
                    >
                        {emoji.display(item)}
                    </span>
                {/if}
                <span class="truncate">:{item.shortcode}:</span>
            </li>
        {/each}
    </ul>
{/if}
