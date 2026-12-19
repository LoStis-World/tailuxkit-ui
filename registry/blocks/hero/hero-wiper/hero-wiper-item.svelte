<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { WiperPanels } from '@/components/wiper-panels';
    import type { HeroWiperItemProps } from './hero-wiper.svelte';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: HeroWiperItemProps = $props();
</script>

<WiperPanels.Panel
    bind:ref
    data-tlxk="hero-wiper-item"
    aria-roledescription="slide"
    {...restProps}
    class={cn('flex bg-background text-foreground', className)}
>
    <div
        class="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-20 sm:px-6"
    >
        {@render children?.()}
    </div>
</WiperPanels.Panel>
