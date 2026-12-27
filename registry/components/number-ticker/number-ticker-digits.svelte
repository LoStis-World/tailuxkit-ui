<script lang="ts">
    import { untrack } from 'svelte';

    let {
        value,
        decimals = 0,
        locale = 'en-US',
    }: {
        value: number;
        decimals?: number;
        locale?: string;
    } = $props();

    const scaled = $derived(Math.round(Math.abs(value) * 10 ** decimals));
    const separators = $derived(
        new Intl.NumberFormat(locale, {
            minimumFractionDigits: 1,
        }).formatToParts(1234567.8),
    );

    let widest = 0;

    const places = $derived.by(() => {
        widest = Math.max(widest, String(scaled).length, decimals + 1);

        return Array.from({ length: widest }, (_, i) => widest - 1 - i);
    });

    const initialPlaces = untrack(() => places.length);

    function separatorAfter(place: number): string | undefined {
        if (decimals > 0 && place === decimals) {
            return separators.find((part) => part.type === 'decimal')?.value;
        }

        if (place > decimals && (place - decimals) % 3 === 0) {
            return separators.find((part) => part.type === 'group')?.value;
        }
    }
</script>

<span dir="ltr" class="inline-flex whitespace-pre">
    {#if value < 0}<span>−</span>{/if}
    {#each places as place (place)}
        {const separator = $derived(separatorAfter(place))}
        <span
            data-empty={(place > decimals && scaled < 10 ** place) || undefined}
            data-added={place >= initialPlaces || undefined}
            class="inline-grid h-[1lh] grid-cols-[1fr] overflow-clip motion-safe:duration-(--number-ticker-duration) motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] data-added:starting:grid-cols-[0fr] data-added:starting:opacity-0 data-empty:grid-cols-[0fr] data-empty:opacity-0 motion-safe:transition-[grid-template-columns,opacity]"
        >
            <span class="flex min-w-0">
                <span
                    style:--digit={Math.floor(scaled / 10 ** place) % 10}
                    class="flex motion-safe:duration-(--number-ticker-duration) motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] before:translate-y-[calc(var(--digit)*-1lh)] motion-safe:before:duration-[inherit] motion-safe:before:ease-[inherit] before:content-['0\a_1\a_2\a_3\a_4\a_5\a_6\a_7\a_8\a_9'] motion-safe:before:transition-[translate]"
                ></span>
                {#if separator}<span>{separator}</span>{/if}
            </span>
        </span>
    {/each}
</span>
