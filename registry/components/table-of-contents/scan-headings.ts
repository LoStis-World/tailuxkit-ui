import type { TocItem } from './table-of-contents.svelte';

const slugify = (text: string): string =>
    text
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-+|-+$/g, '') || 'section';

function textOf(heading: Element): string {
    const copy = heading.cloneNode(true) as Element;

    copy.querySelectorAll('button, [aria-hidden="true"]').forEach((el) =>
        el.remove(),
    );

    return copy.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

export function scanHeadings(
    root: Element,
    selector: string,
    onChange: (items: TocItem[]) => void,
): () => void {
    let frame = 0;
    let last = '';

    function scan(): void {
        const items = [...root.querySelectorAll(selector)].flatMap(
            (heading) => {
                const text = textOf(heading);

                if (!text) {
                    return [];
                }

                if (!heading.id) {
                    const base = slugify(text);
                    let id = base;

                    for (let n = 2; document.getElementById(id); n++) {
                        id = `${base}-${n}`;
                    }

                    heading.id = id;
                }

                return [
                    {
                        id: heading.id,
                        text,
                        level: Number(heading.tagName.slice(1)) || 2,
                    },
                ];
            },
        );
        const key = JSON.stringify(items);

        if (key !== last) {
            last = key;
            onChange(items);
        }
    }

    const observer = new MutationObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(scan);
    });

    observer.observe(root, {
        childList: true,
        subtree: true,
        attributeFilter: ['id'],
    });
    scan();

    return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
    };
}
