import { createContext } from '@/lib/create-context.js';

export type PopoverContext = {
    readonly id: string;
    readonly anchor: string;
    open(): boolean;
    setOpen(next: boolean): void;
    register(el: HTMLElement | null): void;
};

const context = createContext<PopoverContext>(
    'popover',
    '<Popover.Trigger> and <Popover.Content> must be used inside <Popover.Root>',
);

export const setPopoverContext = context.set;
export const getPopoverContext = context.get;
