<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type ShowcaseSwitcherItemProps = {
        children: Snippet;
    };
</script>

<script lang="ts">
    import { onDestroy } from 'svelte';
    import {
        getShowcaseSwitcherContext,
        setShowcaseSwitcherItemContext,
    } from './context.js';

    let { children }: ShowcaseSwitcherItemProps = $props();

    const ctx = getShowcaseSwitcherContext();
    const id = ctx.register();

    setShowcaseSwitcherItemContext({ id });
    onDestroy(() => ctx.unregister(id));
</script>

{@render children()}
