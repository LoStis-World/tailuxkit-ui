export function drawWords(
    ink: CanvasRenderingContext2D,
    label: HTMLElement,
    left: number,
    top: number,
): void {
    const text = label.firstChild;

    if (!text) {
        return;
    }

    const style = getComputedStyle(label);
    const range = document.createRange();

    ink.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ink.textBaseline = 'alphabetic';

    if ('letterSpacing' in ink) {
        ink.letterSpacing =
            style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
    }

    for (const match of (text.textContent ?? '').matchAll(/\S+/g)) {
        range.setStart(text, match.index);
        range.setEnd(text, match.index + match[0].length);

        const box = range.getBoundingClientRect();
        const word =
            style.textTransform === 'uppercase'
                ? match[0].toUpperCase()
                : style.textTransform === 'lowercase'
                  ? match[0].toLowerCase()
                  : match[0];
        const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } =
            ink.measureText(word);

        ink.fillText(
            word,
            box.left - left,
            box.top - top + (box.height + up - down) / 2,
        );
    }
}
