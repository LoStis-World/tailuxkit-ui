import { createContext } from '@/lib/create-context.js';

export type EditorFooterContext = {
    readonly value: string;
    toggle: (value: string) => void;
};

const context = createContext<EditorFooterContext>(
    'editor-footer',
    'EditorFooter parts must be inside EditorFooter.Root',
);

export const setEditorFooterContext = context.set;
export const getEditorFooterContext = context.get;
