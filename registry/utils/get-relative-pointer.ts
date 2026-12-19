export type RelativePointer = {
    x: number;
    y: number;
    fractionX: number;
    fractionY: number;
};

export function getRelativePointer(
    event: PointerEvent,
    element: HTMLElement,
): RelativePointer {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    return {
        x,
        y,
        fractionX: rect.width ? x / rect.width : 0,
        fractionY: rect.height ? y / rect.height : 0,
    };
}
