import { createContext } from '@/lib/create-context.js';

export type DialogContext = {
    readonly dialogId: string;
    readonly titleId: string;
    readonly descriptionId: string;
    open(): boolean;
    setOpen(next: boolean): void;
    register(el: HTMLDialogElement | null): void;
    hasTitle(): boolean;
    setHasTitle(value: boolean): void;
    hasDescription(): boolean;
    setHasDescription(value: boolean): void;
};

const context = createContext<DialogContext>(
    'dialog',
    'The Dialog parts must be used inside <Dialog.Root>',
);

export const setDialogContext = context.set;
export const getDialogContext = context.get;
