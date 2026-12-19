import { getContext, hasContext, setContext } from 'svelte';

export type Context<T> = {
    set: (value: T) => T;
    get: () => T;
};

export type OptionalContext<T> = {
    set: (value: T) => T;
    get: () => T | undefined;
};

export function createContext<T>(
    name: string,
    missing: string | (() => T),
): Context<T> {
    const key = Symbol(name);

    return {
        set: (value: T) => setContext(key, value),
        get: () => {
            if (hasContext(key)) {
                return getContext<T>(key);
            }

            if (typeof missing === 'function') {
                return missing();
            }

            throw new Error(missing);
        },
    };
}

export function createOptionalContext<T>(name: string): OptionalContext<T> {
    const key = Symbol(name);

    return {
        set: (value: T) => setContext(key, value),
        get: () => (hasContext(key) ? getContext<T>(key) : undefined),
    };
}
