<script lang="ts">
    type DuotoneProps = {
        id?: string;
        shadow?: string;
        highlight?: string;
    };

    function hexToUnit(hex: string): [number, number, number] {
        const clean = hex.replace('#', '');
        const r = parseInt(clean.slice(0, 2), 16) / 255;
        const g = parseInt(clean.slice(2, 4), 16) / 255;
        const b = parseInt(clean.slice(4, 6), 16) / 255;

        return [r, g, b];
    }

    let {
        id = 'duotone',
        shadow = '#1e1b4b',
        highlight = '#fbbf24',
    }: DuotoneProps = $props();

    const shadowRgb = $derived(hexToUnit(shadow));
    const highlightRgb = $derived(hexToUnit(highlight));
</script>

<svg
    aria-hidden="true"
    class="absolute left-[-100vw] size-0"
    data-tlxk="duotone"
>
    <defs>
        <filter {id}>
            <feColorMatrix
                type="matrix"
                values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
                result="gray"
            />
            <feComponentTransfer in="gray" result={id}>
                <feFuncR
                    type="table"
                    tableValues="{shadowRgb[0]} {highlightRgb[0]}"
                />
                <feFuncG
                    type="table"
                    tableValues="{shadowRgb[1]} {highlightRgb[1]}"
                />
                <feFuncB
                    type="table"
                    tableValues="{shadowRgb[2]} {highlightRgb[2]}"
                />
            </feComponentTransfer>
        </filter>
    </defs>
</svg>
