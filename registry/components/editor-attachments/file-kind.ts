export type FileKind =
    | 'archive'
    | 'pdf'
    | 'document'
    | 'spreadsheet'
    | 'presentation'
    | 'audio'
    | 'video'
    | 'image'
    | 'code'
    | 'file';

const extensions: Record<Exclude<FileKind, 'file'>, string[]> = {
    archive: ['zip', 'rar', '7z', 'tar', 'gz', 'tgz', 'bz2', 'xz'],
    pdf: ['pdf'],
    document: ['doc', 'docx', 'odt', 'rtf', 'txt', 'md', 'pages'],
    spreadsheet: ['xls', 'xlsx', 'ods', 'csv', 'tsv', 'numbers'],
    presentation: ['ppt', 'pptx', 'odp', 'key'],
    audio: ['mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac', 'opus'],
    video: ['mp4', 'mov', 'webm', 'mkv', 'avi', 'm4v'],
    image: ['svg', 'heic', 'heif', 'tif', 'tiff', 'psd', 'ai', 'eps', 'raw'],
    code: [
        'js',
        'ts',
        'json',
        'html',
        'css',
        'xml',
        'php',
        'py',
        'rb',
        'go',
        'rs',
        'java',
        'c',
        'cpp',
        'h',
        'sh',
        'yml',
        'yaml',
        'sql',
        'svelte',
        'vue',
        'jsx',
        'tsx',
    ],
};

const types: [RegExp, FileKind][] = [
    [/^audio\//, 'audio'],
    [/^video\//, 'video'],
    [/^application\/pdf$/, 'pdf'],
    [/zip|rar|7z|tar|gzip|bzip|xz/, 'archive'],
    [/spreadsheet|excel|csv/, 'spreadsheet'],
    [/presentation|powerpoint/, 'presentation'],
    [/word|opendocument\.text|rtf|^text\/plain$|^text\/markdown$/, 'document'],
    [/^image\//, 'image'],
];

/** Anything with a file name, such as a File or a saved attachment. */
export type NamedFile = { name: string; type?: string };

export function fileExtension(file: NamedFile) {
    const dot = file.name.lastIndexOf('.');

    return dot > 0 ? file.name.slice(dot + 1).toLowerCase() : '';
}

const pictureTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/gif',
    'image/bmp',
];
const pictureExtensions = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif', 'bmp'];

/**
 * Whether the file shows as a picture. The type decides when there is one;
 * saved attachments often have none, then the ending does. SVG never counts,
 * because it can carry scripts.
 */
export function isPicture(file: NamedFile) {
    return file.type
        ? pictureTypes.includes(file.type)
        : pictureExtensions.includes(fileExtension(file));
}

export function fileKind(file: NamedFile): FileKind {
    const extension = fileExtension(file);

    for (const [kind, list] of Object.entries(extensions)) {
        if (list.includes(extension)) {
            return kind as FileKind;
        }
    }

    for (const [pattern, kind] of types) {
        if (pattern.test(file.type ?? '')) {
            return kind;
        }
    }

    return 'file';
}

const fold = 'M14 3v4a1 1 0 0 0 1 1h4';
const page =
    'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2';
const pageTop = 'M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4';

export const fileKindPaths: Record<FileKind, string[]> = {
    archive: [
        'M6 20.735a2 2 0 0 1 -1 -1.735v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-1',
        'M11 17a2 2 0 0 1 2 2v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a2 2 0 0 1 2 -2',
        'M11 5l-1 0',
        'M13 7l-1 0',
        'M11 9l-1 0',
        'M13 11l-1 0',
        'M11 13l-1 0',
        'M13 15l-1 0',
    ],
    pdf: [
        fold,
        pageTop,
        'M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6',
        'M17 18h2',
        'M20 15h-3v6',
        'M11 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1',
    ],
    document: [fold, page, 'M9 9l1 0', 'M9 13l6 0', 'M9 17l6 0'],
    spreadsheet: [fold, page, 'M8 11h8v7h-8l0 -7', 'M8 15h8', 'M11 11v7'],
    presentation: [
        fold,
        pageTop,
        'M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6',
        'M11 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6',
        'M16.5 15h3',
        'M18 15v6',
    ],
    audio: [
        fold,
        page,
        'M10 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
        'M12 16l0 -5l2 1',
    ],
    video: [fold, page, 'M10 12.5v5l4 -2.5l-4 -2.5'],
    image: [fold, page, 'M8 18l3 -3l2 2l1 -1l2 2', 'M10 12h.01'],
    code: [fold, page, 'M10 13l-1 2l1 2', 'M14 13l1 2l-1 2'],
    file: [fold, page],
};
