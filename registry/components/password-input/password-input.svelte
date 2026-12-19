<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PasswordInputProps = WithElementRef<
        Omit<HTMLInputAttributes, 'type' | 'children' | 'files'>,
        HTMLInputElement
    > & {
        toggleLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Input } from '@/components/ui/input';

    let {
        ref = $bindable(null),
        value = $bindable(),
        toggleLabel = 'Show password',
        class: className,
        ...restProps
    }: PasswordInputProps = $props();

    let visible = $state(false);
</script>

<div data-tlxk="password-input" class={cn('relative', className)}>
    <Input
        bind:ref
        bind:value
        autocomplete="current-password"
        {...restProps}
        type={visible ? 'text' : 'password'}
        class="pe-11 [&::-ms-reveal]:hidden"
    />
    <button
        type="button"
        data-tlxk="password-input-toggle"
        aria-label={toggleLabel}
        aria-pressed={visible}
        onclick={() => (visible = !visible)}
        class="group/toggle absolute inset-y-0 end-0 grid w-10 place-items-center rounded-e-4xl text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-4.5 group-aria-pressed/toggle:hidden"
        >
            <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
            <path
                d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
            />
        </svg>
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="hidden size-4.5 group-aria-pressed/toggle:block"
        >
            <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
            <path
                d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"
            />
            <path d="M3 3l18 18" />
        </svg>
    </button>
</div>
