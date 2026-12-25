import { on } from 'svelte/events';

export function whenLoaded(
    image: HTMLImageElement,
    hasSource: boolean,
    wait: (waiting: boolean) => void,
): (() => void) | undefined {
    if (!hasSource) {
        wait(true);

        return;
    }

    let active = true;

    const timer = setTimeout(() => {
        if (!image.complete) {
            wait(true);
        }
    }, 50);

    async function show() {
        clearTimeout(timer);
        await image.decode().catch(() => undefined);

        if (active) {
            wait(false);
        }
    }

    const offLoad = on(image, 'load', show);
    const offError = on(image, 'error', show);

    if (image.complete) {
        show();
    }

    return () => {
        active = false;
        clearTimeout(timer);
        offLoad();
        offError();
    };
}
