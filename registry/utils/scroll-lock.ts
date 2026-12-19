const open = new Set<HTMLDialogElement>();

function apply(): void {
    const root = document.documentElement;

    if (open.size === 0) {
        root.style.overflow = '';
        root.style.scrollbarGutter = '';

        return;
    }

    if (root.style.overflow === 'hidden') {
        return;
    }

    root.style.scrollbarGutter =
        innerWidth - root.clientWidth > 0 ? 'stable' : '';
    root.style.overflow = 'hidden';
}

export function scrollLock(dialog: HTMLDialogElement): () => void {
    const sync = () => {
        if (dialog.open) {
            open.add(dialog);
        } else {
            open.delete(dialog);
        }

        apply();
    };

    const watcher = new MutationObserver(sync);
    watcher.observe(dialog, { attributeFilter: ['open'] });

    if (dialog.open) {
        sync();
    }

    return () => {
        watcher.disconnect();
        open.delete(dialog);
        apply();
    };
}
