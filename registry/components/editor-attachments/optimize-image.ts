export type OptimizeImageOptions = {
    maxEdge?: number;
    type?: string | string[];
    quality?: number;
};

async function encode(
    file: File,
    {
        maxEdge = 2000,
        type = ['image/avif', 'image/webp'],
        quality = 0.82,
        cover,
    }: OptimizeImageOptions & { cover?: [number, number] },
) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
        1,
        cover
            ? Math.max(cover[0] / bitmap.width, cover[1] / bitmap.height)
            : maxEdge / Math.max(bitmap.width, bitmap.height),
    );
    const canvas = document.createElement('canvas');

    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext('2d')!;

    context.imageSmoothingQuality = 'high';
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    for (const format of [type].flat()) {
        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, format, quality),
        );

        if (blob?.type === format) {
            return blob;
        }
    }

    return undefined;
}

export async function optimizeImage(
    file: File,
    options: OptimizeImageOptions = {},
): Promise<File | undefined> {
    if (file.type === 'image/gif') {
        return undefined;
    }

    const blob = await encode(file, options);

    if (!blob || blob.size >= file.size) {
        return undefined;
    }

    const extension = blob.type.split('/')[1];
    const name = file.name.replace(/\.[^.]+$/, '') || 'image';

    return new File([blob], `${name}.${extension}`, { type: blob.type });
}

export async function createThumbnail(
    file: File,
    options: OptimizeImageOptions = {},
): Promise<string | undefined> {
    const blob = await encode(file, {
        quality: 0.7,
        ...options,
        cover: [150, 100],
    });

    return blob && URL.createObjectURL(blob);
}
