<script lang="ts" module>
    import type { ButtonProps } from '@/components/ui/button';
    import type { EditorAttachments } from './attachments.svelte.js';

    export type EditorAttachmentsButtonProps = ButtonProps & {
        attachments: EditorAttachments;
        label?: string;
        tooltipDelay?: number;
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { Tooltip } from '../tooltip/index.js';

    let {
        attachments,
        label = 'Attach files',
        tooltipDelay = 100,
        variant = 'ghost',
        size = 'icon',
        children,
        ...restProps
    }: EditorAttachmentsButtonProps = $props();
</script>

{#snippet button(props: Record<string, unknown>)}
    <Button
        {...props}
        data-tlxk="editor-attachments-button"
        {variant}
        {size}
        aria-label={children ? undefined : label}
        onclick={() => attachments.pick()}
        {...restProps}
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <path
                d="m15 7-6.5 6.5a1.5 1.5 0 0 0 3 3L18 10a3 3 0 0 0-6-6l-6.5 6.5a4.5 4.5 0 0 0 9 9L21 13"
            />
        </svg>
        {@render children?.()}
    </Button>
{/snippet}

{#if children}
    {@render button({})}
{:else}
    <Tooltip text={label} delay={tooltipDelay} arrow={false}>
        {#snippet trigger({ props })}
            {@render button(props)}
        {/snippet}
    </Tooltip>
{/if}
