import { createContext } from '@/lib/create-context.js';

export type LensReelMode = 'glide' | 'step';
export type LensReelOrientation = 'horizontal' | 'vertical';
export type LensReelDirection = 'forward' | 'backward';

export type LensReelContext = {
    readonly mode: LensReelMode;
    readonly loop: boolean;
    count(): number;
    active(): number;
    canPrev(): boolean;
    canNext(): boolean;
    register(): number;
    unregister(id: number): void;
    position(id: number): number;
    prev(): void;
    next(): void;
    goto(index: number): void;
};

const context = createContext<LensReelContext>(
    'lens-reel',
    'The LensReel parts must be used inside <LensReel.Root>',
);

export const setLensReelContext = context.set;
export const getLensReelContext = context.get;
