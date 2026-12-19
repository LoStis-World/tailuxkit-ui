import type { Snippet } from 'svelte';
import { createContext } from '@/lib/create-context.js';

export type ShowcaseSwitcherEntry = {
    id: number;
    trigger?: Snippet;
    label?: string;
    panel?: Snippet;
};

export type ShowcaseSwitcherContext = {
    entries(): ShowcaseSwitcherEntry[];
    activeId(): number;
    register(): number;
    unregister(id: number): void;
    setTrigger(id: number, trigger: Snippet, label: string | undefined): void;
    setPanel(id: number, panel: Snippet): void;
    tabId(id: number): string;
    panelId(id: number): string;
    labelId(id: number): string;
};

const context = createContext<ShowcaseSwitcherContext>(
    'showcase-switcher',
    'The ShowcaseSwitcher parts must be used inside <ShowcaseSwitcher.Root>',
);

export const setShowcaseSwitcherContext = context.set;
export const getShowcaseSwitcherContext = context.get;

const itemContext = createContext<{ id: number }>(
    'showcase-switcher-item',
    'ShowcaseSwitcher.Trigger and .Panel must be used inside <ShowcaseSwitcher.Item>',
);

export const setShowcaseSwitcherItemContext = itemContext.set;
export const getShowcaseSwitcherItemContext = itemContext.get;
