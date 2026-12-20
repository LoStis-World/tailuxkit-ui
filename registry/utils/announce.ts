export type AnnounceOptions = {
    politeness?: 'polite' | 'assertive';
    clearAfter?: number;
};

type Region = {
    element: HTMLElement;
    show?: ReturnType<typeof setTimeout>;
    clear?: ReturnType<typeof setTimeout>;
};

const regions: Partial<Record<'polite' | 'assertive', Region>> = {};

function getRegion(politeness: 'polite' | 'assertive'): {
    region: Region;
    fresh: boolean;
} {
    const existing = regions[politeness];

    if (existing?.element.isConnected) {
        return { region: existing, fresh: false };
    }

    const element = document.createElement('div');
    element.dataset.tlxk = `announce-${politeness}`;
    element.setAttribute('aria-live', politeness);
    element.setAttribute('aria-atomic', 'true');
    element.style.cssText =
        'position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
    document.body.append(element);

    const region: Region = { element };
    regions[politeness] = region;

    return { region, fresh: true };
}

export function announce(
    message: string,
    { politeness = 'polite', clearAfter = 7000 }: AnnounceOptions = {},
): void {
    if (typeof document === 'undefined' || !message) {
        return;
    }

    const { region, fresh } = getRegion(politeness);

    clearTimeout(region.show);
    clearTimeout(region.clear);
    region.element.textContent = '';

    region.show = setTimeout(
        () => {
            region.element.textContent = message;

            if (clearAfter > 0) {
                region.clear = setTimeout(() => {
                    region.element.textContent = '';
                }, clearAfter);
            }
        },
        fresh ? 250 : 50,
    );
}
