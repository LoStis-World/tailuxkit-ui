import { createContext } from '@/lib/create-context.js';

export type ScrollStepsStickyArgs = { index: number; progress: number };

export type ScrollStepsContext = {
    claimIndex: () => number;
    active: () => number;
    progress: () => number;
    reducedMotion: () => boolean;
};

const context = createContext<ScrollStepsContext>(
    'scroll-steps',
    '<ScrollSteps.Step> and <ScrollSteps.Sticky> must be used inside <ScrollSteps.Root>.',
);

export const setScrollStepsContext = context.set;
export const getScrollStepsContext = context.get;
