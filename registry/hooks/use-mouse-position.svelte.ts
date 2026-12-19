import { createSubscriber } from 'svelte/reactivity';
import { on } from 'svelte/events';
import { innerHeight, innerWidth } from 'svelte/reactivity/window';

let x = 0;
let y = 0;
let moved = false;

const subscribe = createSubscriber((update) =>
    on(window, 'pointermove', (event) => {
        if (!event.isTrusted) {
            return;
        }

        x = event.clientX;
        y = event.clientY;
        moved = true;
        update();
    }),
);

export function useMousePosition() {
    return {
        get x() {
            subscribe();

            return x;
        },
        get y() {
            subscribe();

            return y;
        },
        get moved() {
            subscribe();

            return moved;
        },
        get fractionX() {
            subscribe();

            return moved && innerWidth.current ? x / innerWidth.current : 0.5;
        },
        get fractionY() {
            subscribe();

            return moved && innerHeight.current ? y / innerHeight.current : 0.5;
        },
    };
}
