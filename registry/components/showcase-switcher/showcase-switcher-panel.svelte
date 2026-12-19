<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type ShowcaseSwitcherPanelProps = {
        children: Snippet;
    };
</script>

<script lang="ts">
    import {
        getShowcaseSwitcherContext,
        getShowcaseSwitcherItemContext,
    } from './context.js';

    let { children }: ShowcaseSwitcherPanelProps = $props();

    const ctx = getShowcaseSwitcherContext();
    const { id } = getShowcaseSwitcherItemContext();

    // svelte-ignore state_referenced_locally
    ctx.setPanel(id, children);
</script>
