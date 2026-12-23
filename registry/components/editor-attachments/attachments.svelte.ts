import {
    createThumbnail,
    optimizeImage,
    type OptimizeImageOptions,
} from './optimize-image.js';
import { isPicture } from './file-kind.js';

export type AttachmentStatus = number | 'done' | 'error';
export type AttachmentRejection = 'type' | 'size' | 'count' | 'total';
export type AttachmentChange = 'done' | 'error' | 'removed';

export type AttachmentUpload = (
    file: File,
    options: {
        variant: 'original' | 'inline';
        signal: AbortSignal;
        onprogress: (percent: number) => void;
    },
) => Promise<string>;

/**
 * An attachment of a saved post, as your backend stores it. inline is the
 * smaller copy of a picture used in the text, when there is one.
 */
export type SavedAttachment = {
    name: string;
    url: string;
    size?: number;
    type?: string;
    inline?: string;
    thumbnail?: string;
};

/**
 * Only same-site paths and http(s) addresses pass, so a stored
 * "javascript:" or "data:" address never becomes a link or a picture.
 */
export function safeUrl(url: string | undefined) {
    const trimmed = url?.trim();

    return trimmed && /^(https?:\/\/|\/(?![/\\]))/i.test(trimmed)
        ? trimmed
        : undefined;
}

export type EditorAttachmentsOptions = {
    upload: AttachmentUpload;
    accept?: string;
    maxFileSize?: number;
    maxFiles?: number;
    maxTotalSize?: number;
    optimize?: OptimizeImageOptions | false;
    original?: boolean;
    onadd?: (attachments: Attachment[]) => void;
    onremove?: (attachment: Attachment) => void;
};

let counter = 0;

export class Attachment {
    readonly id = `attachment-${++counter}`;
    readonly file: File | undefined;
    readonly name: string;
    readonly size: number;
    readonly type: string;
    readonly image: boolean;
    readonly preview: string | undefined;
    thumbnail = $state<string>();
    status = $state<AttachmentStatus>(0);
    /** True while a picture is being made smaller before the upload starts. */
    optimizing = $state(false);
    url = $state<string>();
    inlineUrl = $state<string>();
    controller = new AbortController();

    /**
     * A File the visitor just picked, or an attachment of a saved post that is
     * already on the server.
     */
    constructor(source: File | SavedAttachment) {
        this.name = source.name;
        this.type = source.type ?? '';
        this.image = isPicture(source);

        if ('url' in source) {
            this.file = undefined;
            this.size = source.size ?? 0;
            this.preview = undefined;
            this.status = 'done';
            this.url = source.url;
            this.inlineUrl = this.image
                ? (safeUrl(source.inline) ?? source.url)
                : undefined;
            this.thumbnail = this.image
                ? (safeUrl(source.thumbnail) ?? this.inlineUrl)
                : undefined;
        } else {
            this.file = source;
            this.size = source.size;
            this.preview = this.image ? URL.createObjectURL(source) : undefined;
        }
    }

    get source() {
        return this.inlineUrl ?? this.preview;
    }
}

export class EditorAttachments {
    items = $state<Attachment[]>([]);
    rejected = $state<{ file: File; reason: AttachmentRejection }[]>([]);
    readonly options: Required<
        Omit<EditorAttachmentsOptions, 'accept' | 'onadd' | 'onremove'>
    > &
        Pick<EditorAttachmentsOptions, 'accept' | 'onadd' | 'onremove'>;
    #listeners: ((attachment: Attachment, change: AttachmentChange) => void)[] =
        [];

    constructor({
        upload,
        accept,
        maxFileSize = Infinity,
        maxFiles = Infinity,
        maxTotalSize = 50 * 1024 * 1024,
        optimize = {},
        original = true,
        onadd,
        onremove,
    }: EditorAttachmentsOptions) {
        this.options = {
            upload,
            accept,
            maxFileSize,
            maxFiles,
            maxTotalSize,
            optimize,
            original,
            onadd,
            onremove,
        };
    }

    get pending() {
        return this.items.some((attachment) => attachment.status !== 'done');
    }

    get totalSize() {
        return this.items.reduce((sum, attachment) => sum + attachment.size, 0);
    }

    accepts(file: File) {
        const { accept } = this.options;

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

    add(files: Iterable<File>) {
        const { maxFileSize, maxFiles, maxTotalSize } = this.options;
        const added: Attachment[] = [];
        const rejected: { file: File; reason: AttachmentRejection }[] = [];
        let total = this.totalSize;

        for (const file of files) {
            const reason: AttachmentRejection | undefined = !this.accepts(file)
                ? 'type'
                : file.size > maxFileSize
                  ? 'size'
                  : this.items.length + added.length >= maxFiles
                    ? 'count'
                    : total + file.size > maxTotalSize
                      ? 'total'
                      : undefined;

            if (reason) {
                rejected.push({ file, reason });
                continue;
            }

            total += file.size;
            added.push(new Attachment(file));
        }

        this.items = [...this.items, ...added];
        this.rejected = rejected;
        added.forEach((attachment) => {
            this.#preview(attachment);
            this.#send(attachment);
        });

        if (added.length) {
            this.options.onadd?.(added);
        }

        return added;
    }

    /**
     * Puts the attachments of a saved post back into the list, for editing it.
     * They count as uploaded and do not call onadd. Entries whose address is not
     * a same-site path or http(s) are left out.
     */
    restore(files: SavedAttachment[]) {
        const restored = files
            .filter((file) => safeUrl(file.url))
            .map(
                (file) =>
                    new Attachment({ ...file, url: safeUrl(file.url) ?? '' }),
            );

        this.items = [...this.items, ...restored];

        return restored;
    }

    /**
     * The uploaded attachments in the shape to store with the post. Pictures
     * picked in this session have only a local preview, so they get no
     * thumbnail; restored ones keep theirs.
     */
    saved(): SavedAttachment[] {
        return this.items
            .filter(
                (attachment) => attachment.status === 'done' && attachment.url,
            )
            .map((attachment) => ({
                name: attachment.name,
                url: attachment.url ?? '',
                size: attachment.size,
                ...(attachment.type && { type: attachment.type }),
                ...(attachment.image &&
                    attachment.inlineUrl !== attachment.url && {
                        inline: attachment.inlineUrl,
                    }),
                ...(!attachment.file &&
                    attachment.thumbnail && {
                        thumbnail: attachment.thumbnail,
                    }),
            }));
    }

    pick() {
        const input = document.createElement('input');

        input.type = 'file';
        input.multiple = this.options.maxFiles > 1;
        input.accept = this.options.accept ?? '';
        input.onchange = () => this.add(input.files ?? []);
        input.click();
    }

    place = (file: File) =>
        new Promise<string>((resolve, reject) => {
            const [attachment] = this.add([file]);

            if (!attachment) {
                reject(new Error(`${file.name} was not accepted`));

                return;
            }

            const stop = this.listen((changed, change) => {
                if (changed !== attachment) {
                    return;
                }

                stop();

                if (change === 'done' && attachment.source) {
                    resolve(attachment.source);
                } else {
                    reject(new Error(`${file.name} could not be uploaded`));
                }
            });
        });

    retry(attachment: Attachment) {
        if (!attachment.file) {
            return;
        }

        attachment.controller = new AbortController();
        this.#send(attachment);
    }

    remove(attachment: Attachment) {
        attachment.controller.abort();
        this.items = this.items.filter((known) => known !== attachment);
        this.#emit(attachment, 'removed');
        this.#release(attachment);

        this.options.onremove?.(attachment);
    }

    listen(
        listener: (attachment: Attachment, change: AttachmentChange) => void,
    ) {
        this.#listeners = [...this.#listeners, listener];

        return () => {
            this.#listeners = this.#listeners.filter(
                (known) => known !== listener,
            );
        };
    }

    destroy() {
        for (const attachment of this.items) {
            attachment.controller.abort();
            this.#release(attachment);
        }

        this.items = [];
        this.#listeners = [];
    }

    #release(attachment: Attachment) {
        for (const url of [attachment.preview, attachment.thumbnail]) {
            if (url?.startsWith('blob:')) {
                URL.revokeObjectURL(url);
            }
        }
    }

    async #preview(attachment: Attachment) {
        const { optimize } = this.options;

        if (!attachment.image || !attachment.file) {
            return;
        }

        const thumbnail = await createThumbnail(
            attachment.file,
            optimize === false ? {} : { type: optimize.type },
        ).catch(() => undefined);

        if (thumbnail && !this.items.includes(attachment)) {
            URL.revokeObjectURL(thumbnail);
        } else {
            attachment.thumbnail = thumbnail;
        }
    }

    #emit(attachment: Attachment, change: AttachmentChange) {
        for (const listener of this.#listeners) {
            listener(attachment, change);
        }
    }

    async #send(attachment: Attachment) {
        const { upload, optimize, original } = this.options;
        const { signal } = attachment.controller;
        const { file } = attachment;

        if (!file) {
            return;
        }

        attachment.status = 0;

        try {
            attachment.optimizing = attachment.image && optimize !== false;

            const small = attachment.optimizing
                ? await optimizeImage(file, optimize || {}).catch(
                      () => undefined,
                  )
                : undefined;

            attachment.optimizing = false;
            const keepOriginal = original || !small;
            const sizes = [keepOriginal ? file.size : 0, small?.size ?? 0];
            const sent = [0, 0];
            const total = sizes[0] + sizes[1];
            const report = (index: number) => (percent: number) => {
                sent[index] = (sizes[index] * percent) / 100;
                attachment.status = Math.min(
                    99,
                    ((sent[0] + sent[1]) / total) * 100,
                );
            };

            const [url, inlineUrl] = await Promise.all([
                keepOriginal
                    ? upload(file, {
                          variant: 'original',
                          signal,
                          onprogress: report(0),
                      })
                    : undefined,
                small &&
                    upload(small, {
                        variant: 'inline',
                        signal,
                        onprogress: report(1),
                    }),
            ]);

            attachment.url = url ?? inlineUrl;
            attachment.inlineUrl = attachment.image
                ? (inlineUrl ?? url)
                : undefined;
            attachment.status = 'done';
            this.#emit(attachment, 'done');
        } catch {
            if (signal.aborted) {
                return;
            }

            attachment.status = 'error';
            this.#emit(attachment, 'error');
        }
    }
}
