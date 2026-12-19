import Root, { type ShowcaseSwitcherProps } from './showcase-switcher.svelte';
import Item, {
    type ShowcaseSwitcherItemProps,
} from './showcase-switcher-item.svelte';
import Trigger, {
    type ShowcaseSwitcherTriggerProps,
} from './showcase-switcher-trigger.svelte';
import Panel, {
    type ShowcaseSwitcherPanelProps,
} from './showcase-switcher-panel.svelte';
import type {
    ShowcaseSwitcherContext,
    ShowcaseSwitcherEntry,
} from './context.js';

export {
    Root,
    Item,
    Trigger,
    Panel,
    Root as ShowcaseSwitcher,
    Item as ShowcaseSwitcherItem,
    Trigger as ShowcaseSwitcherTrigger,
    Panel as ShowcaseSwitcherPanel,
    type ShowcaseSwitcherProps,
    type ShowcaseSwitcherItemProps,
    type ShowcaseSwitcherTriggerProps,
    type ShowcaseSwitcherPanelProps,
    type ShowcaseSwitcherContext,
    type ShowcaseSwitcherEntry,
};
