export async function copyToClipboard(
    text: string,
    onSuccess?: () => void,
): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
    } catch {
        return;
    }

    onSuccess?.();
}
