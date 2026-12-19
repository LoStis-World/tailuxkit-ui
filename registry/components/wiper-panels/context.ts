import { createContext } from '@/lib/create-context.js';

export type WiperPanelsContext = {
    register(id: symbol): () => void;
    index(id: symbol): number;
    state(id: symbol): 'active' | 'leaving' | 'idle';
};

const context = createContext<WiperPanelsContext>(
    'wiper-panels',
    'WiperPanels.Panel must be used inside <WiperPanels.Root>',
);

export const setWiperPanelsContext = context.set;
export const getWiperPanelsContext = context.get;
