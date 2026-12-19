import { MediaQuery } from 'svelte/reactivity';

const query = new MediaQuery('prefers-reduced-motion: reduce');

export function useReducedMotion() {
    return {
        get current() {
            return query.current;
        },
    };
}
