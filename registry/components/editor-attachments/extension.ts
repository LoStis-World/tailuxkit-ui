import { Extension, type Editor } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import type { Attachment, EditorAttachments } from './attachments.svelte.js';

declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        attachments: {
            insertAttachment: (
                attachment: Attachment | Attachment[],
                position?: number,
            ) => ReturnType;
        };
    }
}

export type AttachmentsExtensionOptions = {
    attachments: EditorAttachments | undefined;
    imageType: string;
};

function rewriteSource(editor: Editor, from: string, to?: string) {
    const { tr } = editor.state;
    const hits: {
        pos: number;
        size: number;
        attrs: Record<string, unknown>;
    }[] = [];

    tr.doc.descendants((node, pos) => {
        if (node.attrs?.src === from) {
            hits.push({ pos, size: node.nodeSize, attrs: node.attrs });
        }
    });

    if (!hits.length) {
        return;
    }

    for (const hit of hits.reverse()) {
        if (to) {
            tr.setNodeMarkup(hit.pos, undefined, { ...hit.attrs, src: to });
        } else {
            tr.delete(hit.pos, hit.pos + hit.size);
        }
    }

    editor.view.dispatch(tr.setMeta('addToHistory', false));
}

export const Attachments = Extension.create<
    AttachmentsExtensionOptions,
    { stop: (() => void) | undefined }
>({
    name: 'attachments',
    priority: 1000,

    addOptions() {
        return { attachments: undefined, imageType: 'image' };
    },

    addStorage() {
        return { stop: undefined };
    },

    addCommands() {
        return {
            insertAttachment:
                (attachment, position) =>
                ({ commands }) => {
                    const content = [attachment]
                        .flat()
                        .filter((item) => item.image && item.source)
                        .map((item) => ({
                            type: this.options.imageType,
                            attrs: { src: item.source, alt: item.name },
                        }));

                    if (!content.length) {
                        return false;
                    }

                    return position === undefined
                        ? commands.insertContent(content)
                        : commands.insertContentAt(position, content);
                },
        };
    },

    onCreate() {
        this.storage.stop = this.options.attachments?.listen(
            (attachment, change) => {
                if (change === 'done' && attachment.preview) {
                    rewriteSource(
                        this.editor,
                        attachment.preview,
                        attachment.inlineUrl,
                    );
                } else if (change === 'removed') {
                    for (const src of [
                        attachment.preview,
                        attachment.inlineUrl,
                    ]) {
                        if (src) {
                            rewriteSource(this.editor, src);
                        }
                    }
                }
            },
        );
    },

    onDestroy() {
        this.storage.stop?.();
    },

    addProseMirrorPlugins() {
        const { attachments } = this.options;
        const { editor } = this;

        if (!attachments) {
            return [];
        }

        const take = (files: File[], position?: number) => {
            const added = attachments.add(files);

            editor.commands.insertAttachment(added, position);

            return true;
        };

        return [
            new Plugin({
                key: new PluginKey('attachments'),
                props: {
                    handlePaste: (_view, event) => {
                        const files = [...(event.clipboardData?.files ?? [])];

                        return files.length ? take(files) : false;
                    },
                    handleDrop: (view, event, _slice, moved) => {
                        const files = [...(event.dataTransfer?.files ?? [])];

                        if (moved || !files.length) {
                            return false;
                        }

                        event.preventDefault();

                        return take(
                            files,
                            view.posAtCoords({
                                left: event.clientX,
                                top: event.clientY,
                            })?.pos,
                        );
                    },
                },
            }),
        ];
    },
});
