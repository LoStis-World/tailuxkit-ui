export async function imagePreview(
    source: Blob | HTMLImageElement,
    width = 16,
): Promise<string | null> {
    try {
        const bitmap = await createImageBitmap(source, {
            resizeWidth: width,
            resizeQuality: 'high',
        });
        const canvas = document.createElement('canvas');

        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        canvas.getContext('2d')?.drawImage(bitmap, 0, 0);
        bitmap.close();

        return canvas.toDataURL('image/webp', 0.5);
    } catch {
        return null;
    }
}
