export function maxCharacters(
    text: string,
    maxChar: number = 120,
    ending: string = '...',
): string {
    if (text.length <= maxChar) {
        return text;
    }

    const truncated = text.slice(0, maxChar).replace(/\s+\S*$/, '');

    return truncated.replace(/[\s.,;:!?…-]+$/, '') + ending;
}

export function stripHtmlTags(html: string): string {
    const removeAllHtmlTags = /<(?:"[^"]*"['"]*|'[^']*'['"]*|[^'">])+>/gm;

    return html.replace(removeAllHtmlTags, '');
}

export function calcReadingTime(text: string): string {
    const content = stripHtmlTags(text);
    const wordsPerMinute = 225;
    const wordsCount = content.trim().split(/\s+/).length;
    const minutes = wordsCount / wordsPerMinute;

    if (minutes < 0.5) {
        return 'under 1 min';
    }

    if (minutes < 1.5) {
        return '~1 min';
    }

    return `~${Math.ceil(minutes)} min`;
}
