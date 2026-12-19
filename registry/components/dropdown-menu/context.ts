import { createContext } from '@/lib/create-context.js';

export type MenuContext = {
    setOpen(next: boolean): void;
    close(): void;
    openFrom(): 'first' | 'last';
    setOpenFrom(from: 'first' | 'last'): void;
};

const context = createContext<MenuContext>(
    'dropdown-menu',
    '<DropdownMenu.Trigger>, <DropdownMenu.Content> and <DropdownMenu.Item> must be used inside <DropdownMenu.Root>',
);

export const setMenuContext = context.set;
export const getMenuContext = context.get;
