const units = ['B', 'KB', 'MB', 'GB', 'TB'];

export function formatFileSize(bytes: number, locale = 'en'): string {
    let size = Math.max(0, bytes);
    let unit = 0;

    while (size >= 1024 && unit < units.length - 1) {
        size /= 1024;
        unit++;
    }

    const digits = unit > 1 && size < 100 ? 1 : 0;

    return `${size.toLocaleString(locale, { maximumFractionDigits: digits })} ${units[unit]}`;
}
