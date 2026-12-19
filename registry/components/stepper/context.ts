import { createContext } from '@/lib/create-context.js';

export type StepperApi = {
    value: number;
    count: number;
    isFirst: boolean;
    isLast: boolean;
    next: () => void;
    previous: () => void;
    goTo: (index: number) => void;
};

export type StepperContext = {
    api(): StepperApi;
    panelId(index: number): string;
    triggerId(index: number): string;
};

const context = createContext<StepperContext>(
    'stepper',
    'The Stepper parts must be used inside <Stepper.Root>',
);

export const setStepperContext = context.set;
export const getStepperContext = context.get;
