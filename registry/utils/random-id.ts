type RandomID = { idLength?: number; prefix?: string };

export function randomID(options: RandomID = {}): string {
    const { idLength = 16, prefix = 'lw' } = options;

    const bytes = crypto.getRandomValues(
        new Uint8Array(Math.ceil(idLength / 2)),
    );
    const id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'))
        .join('')
        .substring(0, idLength);

    return prefix ? `${prefix}-${id}` : id;
}
