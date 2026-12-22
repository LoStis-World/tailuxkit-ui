import {
    createThumbnail,
    optimizeImage,
    type OptimizeImageOptions,
} from './optimize-image.js';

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

const pictureTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/gif',
    'image/bmp',
];

let counter = 0;

export class Attachment {
    readonly id = `attachment-${++counter}`;
    readonly file: File;
    readonly image: boolean;
    readonly preview: string | undefined;
    thumbnail = $state<string>();
    status = $state<AttachmentStatus>(0);
    url = $state<string>();
    inlineUrl = $state<string>();
    controller = new AbortController();

    constructor(file: File) {
        this.file = file;
        this.image = pictureTypes.includes(file.type);
        this.preview = this.image ? URL.createObjectURL(file) : undefined;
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
        return this.items.reduce(
            (sum, attachment) => sum + attachment.file.size,
            0,
        );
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
            if (url) {
                URL.revokeObjectURL(url);
            }
        }
    }

    async #preview(attachment: Attachment) {
        const { optimize } = this.options;

        if (!attachment.image) {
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

        attachment.status = 0;

        try {
            const small =
                attachment.image && optimize !== false
                    ? await optimizeImage(attachment.file, optimize).catch(
                          () => undefined,
                      )
                    : undefined;
            const keepOriginal = original || !small;
            const sizes = [
                keepOriginal ? attachment.file.size : 0,
                small?.size ?? 0,
            ];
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
                    ? upload(attachment.file, {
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
