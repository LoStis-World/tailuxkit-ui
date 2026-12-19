import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './wiper-panels.svelte';
import Panel from './wiper-panels-panel.svelte';

type WiperPanelsProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    value?: number;
    controls?: 'both' | 'next' | 'prev' | 'none';
    hover?: boolean;
    scroll?: boolean;
    pivot?: 'top' | 'bottom';
    duration?: number;
    nextLabel?: string;
    prevLabel?: string;
};

type WiperPanelsPanelProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;

const WiperPanels = { Root, Panel };

export {
    Root,
    Panel,
    WiperPanels,
    type WiperPanelsProps,
    type WiperPanelsPanelProps,
};
export default WiperPanels;
