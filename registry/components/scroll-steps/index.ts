import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './scroll-steps.svelte';
import Step from './scroll-steps-step.svelte';
import Sticky from './scroll-steps-sticky.svelte';

type ScrollStepsProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    stepHeight?: string;
    pinHeight?: string;
    side?: 'start' | 'end';
    rail?: boolean;
    onStep?: (index: number) => void;
    children: Snippet;
};

export {
    Root,
    Step,
    Sticky,
    Root as ScrollSteps,
    Step as ScrollStepsStep,
    Sticky as ScrollStepsSticky,
    type ScrollStepsProps,
};
