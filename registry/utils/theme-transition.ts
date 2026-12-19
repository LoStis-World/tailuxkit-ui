export type ThemeMode = 'light' | 'dark';

export type ThemePreference = ThemeMode | 'system';

export type ThemeController = {
    readonly mode: ThemeMode | undefined;
    readonly preference: ThemePreference;
    set: (preference: ThemePreference) => void | Promise<void>;
};

export type ThemeTransitionEffect =
    'circle' | 'ink' | 'curtain' | 'blinds' | 'blur' | 'none';

export type ThemeTransitionOrigin = Event | Element | { x: number; y: number };

export type ThemeTransitionOptions = {
    effect?: ThemeTransitionEffect;
    origin?: ThemeTransitionOrigin;
    duration?: number;
};

const PROPERTIES = [
    '--theme-x',
    '--theme-y',
    '--theme-r',
    '--theme-duration',
] as const;

let latest = 0;

function resolveOrigin(origin: ThemeTransitionOrigin | undefined): {
    x: number;
    y: number;
} {
    if (origin instanceof MouseEvent && origin.detail > 0) {
        return { x: origin.clientX, y: origin.clientY };
    }

    const element =
        origin instanceof Event ? origin.currentTarget : (origin ?? null);

    if (element instanceof Element) {
        const rect = element.getBoundingClientRect();

        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    if (origin && 'x' in origin) {
        return origin;
    }

    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

export function themeTransition(
    apply: () => void | Promise<void>,
    { effect = 'circle', origin, duration }: ThemeTransitionOptions = {},
): Promise<void> {
    if (
        effect === 'none' ||
        typeof document.startViewTransition !== 'function' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return Promise.resolve(apply());
    }

    const root = document.documentElement;
    const { x, y } = resolveOrigin(origin);
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
    );
    const id = ++latest;

    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${radius}px`);

    if (duration) {
        root.style.setProperty('--theme-duration', `${duration}ms`);
    }

    root.dataset.themeTransition = effect;

    return document.startViewTransition(apply).finished.finally(() => {
        if (id !== latest) {
            return;
        }

        delete root.dataset.themeTransition;

        for (const property of PROPERTIES) {
            root.style.removeProperty(property);
        }
    });
}
