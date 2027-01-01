<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, buttonVariants } from '@/components/ui/button';
    import type { ProfileEditUploadLabels } from './profile-edit.svelte';

    let {
        name,
        labels,
        types,
        size,
        shown,
        stored,
        invalid,
        describedby,
        url = $bindable(''),
        removed = $bindable(false),
        refused = $bindable(false),
        edit,
        class: className,
    }: {
        name: string;
        labels: ProfileEditUploadLabels;
        types: string[];
        size: number;
        shown: boolean;
        stored: boolean;
        invalid: boolean;
        describedby: string;
        url?: string;
        removed?: boolean;
        refused?: boolean;
        edit: (file: File) => Promise<File | null>;
        class?: string;
    } = $props();

    let input = $state<HTMLInputElement | null>(null);
    let file: File | null = null;

    function keep(next: File | null) {
        if (url) {
            URL.revokeObjectURL(url);
        }

        file = next;
        url = next ? URL.createObjectURL(next) : '';

        if (!input) {
            return;
        }

        if (next) {
            const transfer = new DataTransfer();

            transfer.items.add(next);
            input.files = transfer.files;
            removed = false;
        } else {
            input.value = '';
        }
    }

    async function adjust(source: File) {
        keep((await edit(source)) ?? file);
    }

    function choose(event: Event & { currentTarget: HTMLInputElement }) {
        const chosen = event.currentTarget.files?.[0];

        refused = Boolean(
            chosen && (!types.includes(chosen.type) || chosen.size > size),
        );

        if (!chosen || refused) {
            keep(chosen ? file : null);
        } else {
            void adjust(chosen);
        }
    }

    function free() {
        return () => keep(null);
    }

    export function reset() {
        keep(null);
        removed = false;
        refused = false;
    }
</script>

<div {@attach free} class={cn('flex flex-wrap gap-2', className)}>
    <label
        class={buttonVariants({
            variant: 'outline',
            class: 'cursor-pointer has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
        })}
    >
        {labels.choose}
        <input
            bind:this={input}
            type="file"
            {name}
            accept={types.join(',')}
            onchange={choose}
            aria-invalid={invalid ? 'true' : undefined}
            aria-describedby={describedby}
            class="sr-only"
        />
    </label>
    {#if url}
        <Button variant="outline" onclick={() => file && adjust(file)}>
            {labels.adjust}
        </Button>
    {/if}
    {#if shown}
        <Button
            variant="ghost"
            onclick={() => {
                reset();
                removed = stored;
                input?.focus();
            }}
        >
            {labels.remove}
        </Button>
    {/if}
    {#if removed}
        <input type="hidden" name="remove_{name}" value="1" />
    {/if}
</div>
