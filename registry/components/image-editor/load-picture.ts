import type { Picture } from './crop.js';

export function loadPicture(file: File): Promise<Picture> {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const source = new Image();

        source.onload = () => {
            URL.revokeObjectURL(url);
            resolve({
                source,
                width: source.naturalWidth,
                height: source.naturalHeight,
            });
        };
        source.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error(`${file.name} could not be opened`));
        };
        source.src = url;
    });
}

export function shrink(picture: Picture, edge: number): Picture {
    const scale = Math.min(1, edge / Math.max(picture.width, picture.height));
    const source = document.createElement('canvas');

    source.width = Math.max(1, Math.round(picture.width * scale));
    source.height = Math.max(1, Math.round(picture.height * scale));

    const context = source.getContext('2d', { willReadFrequently: true })!;

    context.imageSmoothingQuality = 'high';
    context.drawImage(picture.source, 0, 0, source.width, source.height);

    return { source, width: source.width, height: source.height };
}
