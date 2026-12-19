import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './file-tree.svelte';

type FileTreeNode = {
    name: string;
    children?: FileTreeNode[];
    open?: boolean;
    active?: boolean;
};

type FileTreeProps = WithElementRef<
    Omit<HTMLAttributes<HTMLUListElement>, 'children'>,
    HTMLUListElement
> & {
    items: FileTreeNode[];
};

export { Root, Root as FileTree, type FileTreeNode, type FileTreeProps };
export default Root;
