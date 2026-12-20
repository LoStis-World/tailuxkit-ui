<script lang="ts" module>
    import type { ButtonProps } from '@/components/ui/button';

    export type SkipLinkProps = Omit<ButtonProps, 'href'> & {
        target?: string;
        label?: string;
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        target = 'main',
        label = 'Skip to content',
        variant = 'default',
        class: className,
        children,
        ...restProps
    }: SkipLinkProps = $props();

    function focusable(node: HTMLElement) {
        const prepare = () => {
            const element = document.getElementById(target);

            if (element && !element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '-1');
            }
        };

        node.addEventListener('click', prepare);

        return () => node.removeEventListener('click', prepare);
    }
</script>

<Button
    bind:ref
    href="#{target}"
    {variant}
    data-tlxk="skip-link"
    {@attach focusable}
    {...restProps}
    class={cn('fixed top-4 left-4 z-100 not-focus:sr-only', className)}
>
    {#if children}{@render children()}{:else}{label}{/if}
</Button>
