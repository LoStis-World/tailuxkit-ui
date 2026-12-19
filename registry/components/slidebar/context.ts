import { createContext } from '@/lib/create-context.js';

export type SlidebarPosition = 'left' | 'right' | 'top' | 'bottom';

export type SlidebarContext = {
    position: SlidebarPosition;
    panelId: string;
    label: string;
    open: () => boolean;
    near: () => boolean;
    drift: () => string;
    toggle: () => void;
};

const context = createContext<SlidebarContext>(
    'slidebar',
    '<Slidebar.Trigger>, <Slidebar.Header>, <Slidebar.Content> and <Slidebar.Footer> must be used inside <Slidebar.Root>.',
);

export const setSlidebarContext = context.set;
export const getSlidebarContext = context.get;
