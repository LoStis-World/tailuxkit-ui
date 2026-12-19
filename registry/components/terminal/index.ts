import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './terminal.svelte';

type TerminalLine = {
    kind: 'command' | 'output';
    text: string;
};

type TerminalProps = WithElementRef<
    Omit<HTMLAttributes<HTMLElement>, 'children'>
> & {
    lines: TerminalLine[];
    title?: string;
    prompt?: string;
    speed?: number;
};

export { Root, Root as Terminal, type TerminalLine, type TerminalProps };
export default Root;
