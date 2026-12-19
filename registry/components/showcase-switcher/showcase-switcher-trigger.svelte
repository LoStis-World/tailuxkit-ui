<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type ShowcaseSwitcherTriggerProps = {
        label?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import {
        getShowcaseSwitcherContext,
        getShowcaseSwitcherItemContext,
    } from './context.js';

    let { label, children }: ShowcaseSwitcherTriggerProps = $props();

    const ctx = getShowcaseSwitcherContext();
    const { id } = getShowcaseSwitcherItemContext();

    // svelte-ignore state_referenced_locally
    ctx.setTrigger(id, children, label);
</script>
