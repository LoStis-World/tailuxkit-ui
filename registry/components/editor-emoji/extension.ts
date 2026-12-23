import { InputRule, Node, type Editor } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import type { EditorEmoji, EmojiItem } from './emoji.svelte.js';

declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        emoji: {
            insertEmoji: (
                item: EmojiItem,
                range?: { from: number; to: number },
            ) => ReturnType;
        };
    }
}

export type EmojiExtensionOptions = {
    emoji: EditorEmoji | undefined;
};

const suggestionPattern = /(?:^|[\s([{"'])(:[a-z0-9_+-]{2,32})$/;

export function pickSuggestion(
    editor: Editor,
    emoji: EditorEmoji,
    item: EmojiItem,
) {
    const { suggestion } = emoji;

    if (!suggestion) {
        return;
    }

    editor.chain().focus().insertEmoji(item, suggestion).run();
    emoji.suggestion = null;
}

export const Emoji = Node.create<EmojiExtensionOptions>({
    name: 'customEmoji',
    inline: true,
    group: 'inline',
    atom: true,
    selectable: false,
    draggable: false,

    addOptions() {
        return { emoji: undefined };
    },

    addAttributes() {
        return { shortcode: { default: null } };
    },

    parseHTML() {
        return [
            {
                tag: 'img[data-emoji]',
                priority: 60,
                getAttrs: (element) => {
                    const shortcode = element.getAttribute('data-emoji');

                    return shortcode && this.options.emoji?.find(shortcode)?.src
                        ? { shortcode }
                        : false;
                },
            },
            { tag: 'img[data-emoji]', priority: 55, ignore: true },
        ];
    },

    renderHTML({ node }) {
        const shortcode = String(node.attrs.shortcode);
        const src = this.options.emoji?.find(shortcode)?.src;

        if (!src) {
            return ['span', { 'data-emoji': shortcode }, `:${shortcode}:`];
        }

        return [
            'img',
            {
                src,
                alt: `:${shortcode}:`,
                title: `:${shortcode}:`,
                'data-emoji': shortcode,
                draggable: 'false',
                class: 'inline-block size-[1.25em] align-[-0.25em]',
            },
        ];
    },

    renderText({ node }) {
        return `:${node.attrs.shortcode}:`;
    },

    addCommands() {
        return {
            insertEmoji:
                (item, range) =>
                ({ commands }) => {
                    const emoji = this.options.emoji;
                    const content = item.src
                        ? {
                              type: this.name,
                              attrs: { shortcode: item.shortcode },
                          }
                        : (emoji?.display(item) ?? item.char ?? '');

                    if (!content) {
                        return false;
                    }

                    emoji?.use(item);

                    return range
                        ? commands.insertContentAt(range, content)
                        : commands.insertContent(content);
                },
        };
    },

    addInputRules() {
        const emoji = this.options.emoji;

        if (!emoji) {
            return [];
        }

        return [
            new InputRule({
                find: /:([a-z0-9_+-]{2,32}):$/,
                handler: ({ range, match, commands }) => {
                    const item = emoji.find(match[1]);

                    if (!item) {
                        return null;
                    }

                    emoji.suggestion = null;
                    commands.insertEmoji(item, range);
                },
            }),
        ];
    },

    addProseMirrorPlugins() {
        const emoji = this.options.emoji;
        const editor = this.editor;

        if (!emoji) {
            return [];
        }

        let dismissed: number | undefined;

        const close = () => {
            emoji.suggestion = null;
        };

        return [
            new Plugin({
                key: new PluginKey('emojiSuggestion'),
                view: (view) => ({
                    update: () => {
                        const { selection } = view.state;
                        const { $from } = selection;
                        const before =
                            selection.empty && $from.parent.isTextblock
                                ? $from.parent.textBetween(
                                      Math.max(0, $from.parentOffset - 40),
                                      $from.parentOffset,
                                      undefined,
                                      '\ufffc',
                                  )
                                : '';
                        const match = before.match(suggestionPattern);

                        if (!match || !view.hasFocus()) {
                            close();
                            dismissed = undefined;

                            return;
                        }

                        const from = $from.pos - match[1].length;

                        if (dismissed === from) {
                            return;
                        }

                        void emoji.load();

                        if (emoji.suggestion?.query !== match[1].slice(1)) {
                            emoji.highlighted = 0;
                        }

                        emoji.suggestion = {
                            from,
                            to: $from.pos,
                            query: match[1].slice(1),
                        };
                    },
                    destroy: close,
                }),
                props: {
                    handleKeyDown: (_view, event) => {
                        const results = emoji.suggestions;

                        if (!emoji.suggestion || !results.length) {
                            return false;
                        }

                        if (
                            event.key === 'ArrowDown' ||
                            event.key === 'ArrowUp'
                        ) {
                            const step = event.key === 'ArrowDown' ? 1 : -1;
                            emoji.highlighted =
                                (emoji.highlighted + step + results.length) %
                                results.length;

                            return true;
                        }

                        if (event.key === 'Enter' || event.key === 'Tab') {
                            pickSuggestion(
                                editor,
                                emoji,
                                results[emoji.highlighted] ?? results[0],
                            );

                            return true;
                        }

                        if (event.key === 'Escape') {
                            dismissed = emoji.suggestion.from;
                            close();

                            return true;
                        }

                        return false;
                    },
                },
            }),
        ];
    },
});
