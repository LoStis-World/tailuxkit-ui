<script lang="ts">
    type GooeyProps = {
        id?: string;
        blur?: number;
    };
    let { id = 'gooey', blur = 8 }: GooeyProps = $props();
</script>

<svg aria-hidden="true" class="absolute left-[-100vw] size-0" data-tlxk="gooey">
    <defs>
        <filter {id}>
            <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={blur}
                result="blur"
            />
            <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                result={id}
            />
        </filter>
    </defs>
</svg>
