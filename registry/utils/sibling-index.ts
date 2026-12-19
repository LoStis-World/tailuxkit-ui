export function siblingIndex(parent: HTMLElement): () => void {
    const apply = () => {
        const count = String(parent.children.length);

        Array.from(parent.children).forEach((child, index) => {
            if (child instanceof HTMLElement || child instanceof SVGElement) {
                child.style.setProperty('--sibling-index', String(index + 1));
                child.style.setProperty('--sibling-count', count);
            }
        });
    };

    apply();

    const watcher = new MutationObserver(apply);
    watcher.observe(parent, { childList: true });

    return () => {
        watcher.disconnect();

        for (const child of parent.children) {
            if (child instanceof HTMLElement || child instanceof SVGElement) {
                child.style.removeProperty('--sibling-index');
                child.style.removeProperty('--sibling-count');
            }
        }
    };
}
