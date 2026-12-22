<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import {
        adjust,
        applyMatrix,
        combine,
        fadeIn,
        type ColorAdjustments,
    } from './color-matrix.js';
    import {
        drawCrop,
        place,
        turn,
        turnedSize,
        type Crop,
        type Picture,
    } from './crop.js';
    import { loadPicture, shrink } from './load-picture.js';
    import {
        drawVignette,
        FILTERS,
        type ImageFilter,
        type ImageFilterName,
    } from './filters.js';

    export type ImageEditorAspect = { label: string; value?: number };

    const LABELS = {
        pictures: 'Pictures',
        all: 'Use shape, filter and colors for all pictures',
        stage: 'Picture position. Drag it or use the arrow keys.',
        panels: 'Tools',
        crop: 'Crop',
        filters: 'Filters',
        adjust: 'Adjust',
        shape: 'Shape',
        zoom: 'Zoom',
        straighten: 'Straighten',
        rotate: 'Rotate',
        flip: 'Flip',
        filter: 'Filter',
        none: 'None',
        vivid: 'Vivid',
        golden: 'Golden',
        harbor: 'Harbor',
        dusk: 'Dusk',
        meadow: 'Meadow',
        faded: 'Faded',
        paper: 'Paper',
        silver: 'Silver',
        noir: 'Noir',
        tint: 'Tint',
        strength: 'Strength',
        brightness: 'Brightness',
        contrast: 'Contrast',
        saturation: 'Saturation',
        warmth: 'Warmth',
        reset: 'Reset',
        cancel: 'Cancel',
        save: 'Save',
        error: 'This picture could not be opened.',
    };

    export type ImageEditorLabels = typeof LABELS;

    export type ImageEditorProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>
    > & {
        files: File[];
        index?: number;
        aspects?: ImageEditorAspect[];
        maxEdge?: number;
        type?: 'image/webp' | 'image/jpeg' | 'image/png';
        quality?: number;
        labels?: Partial<ImageEditorLabels>;
        onsave: (files: File[]) => void;
        oncancel?: () => void;
    };

    const filters = Object.keys(FILTERS) as ImageFilterName[];
    const adjustments = [
        'brightness',
        'contrast',
        'saturation',
        'warmth',
    ] as const;

    const START: Crop = {
        zoom: 1,
        angle: 0,
        turns: 0,
        flip: false,
        x: 0,
        y: 0,
    };
    const NEUTRAL: ColorAdjustments = {
        brightness: 0,
        contrast: 0,
        saturation: 0,
        warmth: 0,
    };
    const MARGIN = 20;
    const STAGE_EDGE = 1400;
    const THUMB_EDGE = 320;

    type Edit = {
        aspect: number;
        crop: Crop;
        filter: ImageFilterName;
        strength: number;
        values: ColorAdjustments;
    };

    type Entry = { file: File; thumb?: Picture; failed: boolean };

    const saved = new WeakMap<File, { file: File; edit: Edit }>();

    function blank(): Edit {
        return {
            aspect: 0,
            crop: { ...START },
            filter: 'none',
            strength: 100,
            values: { ...NEUTRAL },
        };
    }
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { RangeSlider } from '@/components/range-slider';
    import { SegmentedControl } from '@/components/segmented-control';
    import { cn } from '@/lib/utils.js';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        files,
        index = 0,
        aspects = [
            { label: 'Original' },
            { label: '1:1', value: 1 },
            { label: '4:3', value: 4 / 3 },
            { label: '16:9', value: 16 / 9 },
            { label: '3:4', value: 3 / 4 },
        ],
        maxEdge = 2400,
        type = 'image/webp',
        quality = 0.85,
        labels,
        onsave,
        oncancel,
        class: className,
        ...restProps
    }: ImageEditorProps = $props();

    const text = $derived({ ...LABELS, ...labels });

    let entries = $state.raw<Entry[]>([]);
    let edits = $state<Edit[]>([]);
    let current = $state(0);
    let all = $state(true);
    let sharp = $state.raw<{ file: File; picture: Picture }>();
    let saving = $state(false);
    let primary = $state.raw([0, 0, 0]);
    let width = $state(0);
    let height = $state(0);
    let panel = $state('crop');
    let touches: PointerEvent[] = [];

    const entry = $derived(entries[current]);
    const original = $derived(entry?.file);
    const edit = $derived(edits[current] ?? blank());
    const picture = $derived(
        sharp && sharp.file === original ? sharp.picture : entry?.thumb,
    );
    const ready = $derived(
        entries.length > 0 &&
            entries.every((item) => item.thumb || item.failed) &&
            entries.some((item) => item.thumb),
    );
    const ratio = $derived(picture ? ratioOf(picture, edit) : 1);
    const placement = $derived(picture && place(picture, edit.crop, ratio));
    const frame = $derived(
        Math.max(
            1,
            Math.min(width - MARGIN * 2, (height - MARGIN * 2) * ratio),
        ),
    );

    function open(root: HTMLElement) {
        let closed = false;
        const known = files.map((file) => saved.get(file));

        primary = readPrimary(root);
        const list = files.map((file, i) => ({
            file: known[i]?.file ?? file,
            failed: false,
        }));

        entries = list;
        edits = known.map((item) =>
            item ? structuredClone(item.edit) : blank(),
        );
        current = Math.min(index, files.length - 1);
        void loadThumbs(list, () => closed);

        return () => {
            closed = true;
        };
    }

    async function loadThumbs(list: Entry[], isClosed: () => boolean) {
        for (const [i, item] of list.entries()) {
            let next: Entry;

            try {
                next = {
                    ...item,
                    thumb: shrink(await loadPicture(item.file), THUMB_EDGE),
                };
            } catch {
                next = { ...item, failed: true };
            }

            if (isClosed()) {
                return;
            }

            entries = entries.map((known, at) => (at === i ? next : known));
        }
    }

    function sharpen() {
        const file = original;
        let closed = false;

        if (file) {
            loadPicture(file)
                .then((next) => {
                    if (!closed) {
                        sharp = { file, picture: shrink(next, STAGE_EDGE) };
                    }
                })
                .catch(() => {});
        }

        return () => {
            closed = true;
        };
    }

    function ratioOf(of: Picture, { aspect, crop }: Edit) {
        const [across, down] = turnedSize(of, crop.turns);

        return aspect < 0 ? 1 : (aspects[aspect]?.value ?? across / down);
    }

    function change(patch: Partial<Omit<Edit, 'crop'>>) {
        const targets = all ? edits : [edits[current]];

        for (const target of targets) {
            Object.assign(target, patch);
        }
    }

    function adjustBy(name: keyof ColorAdjustments, value: number) {
        for (const target of all ? edits : [edits[current]]) {
            target.values[name] = value;
        }
    }

    function paint(
        context: CanvasRenderingContext2D,
        { filter, strength, values }: Edit,
        ...area: [number, number, number, number]
    ) {
        const look: ImageFilter = FILTERS[filter];

        applyMatrix(
            context,
            combine(
                fadeIn(look.colors(primary), strength / 100),
                adjust(values),
            ),
            ...area,
        );
        drawVignette(context, ((look.vignette ?? 0) * strength) / 100, ...area);
    }

    function canvas(across: number, down: number) {
        const node = document.createElement('canvas');

        node.width = across;
        node.height = down;

        return node;
    }

    function readPrimary(root: HTMLElement) {
        const context = canvas(1, 1).getContext('2d')!;

        context.fillStyle =
            getComputedStyle(root).getPropertyValue('--primary');
        context.fillRect(0, 0, 1, 1);

        return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)].map(
            (value) => value / 255,
        );
    }

    function measure(node: HTMLElement) {
        const observer = new ResizeObserver(() => {
            width = node.clientWidth;
            height = node.clientHeight;
        });

        observer.observe(node);

        return () => observer.disconnect();
    }

    function drawStage(node: HTMLCanvasElement) {
        if (!picture || !placement || !width) {
            node.width = 0;

            return;
        }

        const density = Math.min(2, window.devicePixelRatio || 1);
        const context = node.getContext('2d', { willReadFrequently: true })!;

        node.width = width * density;
        node.height = height * density;

        const centerX = node.width / 2;
        const centerY = node.height / 2;
        const across = frame * density;
        const down = across / ratio;
        const left = Math.round(centerX - across / 2);
        const top = Math.round(centerY - down / 2);
        const area = [
            left,
            top,
            Math.round(across),
            Math.max(1, Math.round(down)),
        ] satisfies [number, number, number, number];

        context.imageSmoothingQuality = 'medium';
        context.globalAlpha = 0.25;
        drawCrop(
            context,
            picture,
            edit.crop,
            placement,
            centerX,
            centerY,
            across,
        );
        context.globalAlpha = 1;
        context.clearRect(...area);
        context.save();
        context.beginPath();
        context.rect(...area);
        context.clip();
        drawCrop(
            context,
            picture,
            edit.crop,
            placement,
            centerX,
            centerY,
            across,
        );
        context.restore();
        paint(context, edit, ...area);

        context.lineWidth = density;
        context.strokeStyle = 'rgb(0 0 0 / 0.35)';
        context.strokeRect(
            area[0] - density,
            area[1] - density,
            area[2] + density * 2,
            area[3] + density * 2,
        );
        context.strokeStyle = 'white';
        context.strokeRect(...area);

        if (panel === 'crop') {
            context.strokeStyle = 'rgb(255 255 255 / 0.45)';
            context.beginPath();

            for (const third of [1 / 3, 2 / 3]) {
                context.moveTo(left + area[2] * third, top);
                context.lineTo(left + area[2] * third, top + area[3]);
                context.moveTo(left, top + area[3] * third);
                context.lineTo(left + area[2], top + area[3] * third);
            }

            context.stroke();
        }
    }

    function drawThumb(of: Picture | undefined, look: Edit) {
        return (node: HTMLCanvasElement) => {
            if (!of) {
                return;
            }

            const context = node.getContext('2d', {
                willReadFrequently: true,
            })!;
            const size = node.width;
            const shape = ratioOf(of, look);
            const across = Math.round(shape < 1 ? size * shape : size);
            const down = Math.round(across / shape);
            const left = Math.round((size - across) / 2);
            const top = Math.round((size - down) / 2);

            context.clearRect(0, 0, size, size);
            context.save();
            context.beginPath();
            context.rect(left, top, across, down);
            context.clip();
            drawCrop(
                context,
                of,
                look.crop,
                place(of, look.crop, shape),
                size / 2,
                size / 2,
                across,
            );
            context.restore();
            paint(context, look, left, top, across, down);
        };
    }

    function pan(x: number, y: number) {
        if (!placement) {
            return;
        }

        const [across, down] = turn(x / frame, y / frame, -edit.crop.angle);

        edit.crop.x = placement.x + across;
        edit.crop.y = placement.y + down;
    }

    function zoomBy(factor: number) {
        edit.crop.zoom = Math.min(4, Math.max(1, edit.crop.zoom * factor));
    }

    function distance() {
        return Math.hypot(
            touches[0].clientX - touches[1].clientX,
            touches[0].clientY - touches[1].clientY,
        );
    }

    function press(event: PointerEvent & { currentTarget: HTMLElement }) {
        event.currentTarget.setPointerCapture(event.pointerId);
        touches = [...touches, event].slice(-2);
    }

    function move(event: PointerEvent) {
        const at = touches.findIndex(
            (touch) => touch.pointerId === event.pointerId,
        );

        if (at < 0) {
            return;
        }

        const last = touches[at];
        const before = touches.length > 1 ? distance() : 0;

        touches[at] = event;
        pan(
            (event.clientX - last.clientX) / touches.length,
            (event.clientY - last.clientY) / touches.length,
        );

        if (before) {
            zoomBy(distance() / before);
        }
    }

    function release(event: PointerEvent) {
        touches = touches.filter(
            (touch) => touch.pointerId !== event.pointerId,
        );
    }

    function handleKey(event: KeyboardEvent) {
        const step = event.shiftKey ? 40 : 8;
        const moves: Record<string, [number, number]> = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
        };

        if (event.key in moves) {
            event.preventDefault();
            pan(...moves[event.key]);
        }
    }

    function rotate() {
        const { crop } = edit;
        const { x, y } = placement ?? crop;

        edit.crop = {
            ...crop,
            turns: (crop.turns + (crop.flip ? 3 : 1)) % 4,
            x: -y,
            y: x,
        };
    }

    function mirror() {
        const { crop } = edit;

        edit.crop = {
            ...crop,
            flip: !crop.flip,
            angle: -crop.angle,
            x: -(placement?.x ?? crop.x),
        };
    }

    function reset() {
        edits = edits.map((known, i) =>
            all || i === current ? blank() : known,
        );
    }

    async function render({ file }: Entry, look: Edit) {
        const source = await loadPicture(file);
        const shape = ratioOf(source, look);
        const position = place(source, look.crop, shape);
        const across = Math.max(
            1,
            Math.round(Math.min(1 / position.scale, maxEdge, maxEdge * shape)),
        );
        const down = Math.max(1, Math.round(across / shape));
        const node = canvas(across, down);
        const context = node.getContext('2d')!;

        context.imageSmoothingQuality = 'high';

        if (type === 'image/jpeg') {
            context.fillStyle = 'white';
            context.fillRect(0, 0, across, down);
        }

        drawCrop(
            context,
            source,
            look.crop,
            position,
            across / 2,
            down / 2,
            across,
        );
        paint(context, look, 0, 0, across, down);

        const blob = await new Promise<Blob | null>((resolve) =>
            node.toBlob(resolve, type, quality),
        );

        if (!blob) {
            throw new Error(`${file.name} could not be saved`);
        }

        const extension = blob.type
            .replace('image/', '')
            .replace('jpeg', 'jpg');
        const result = new File(
            [blob],
            `${file.name.replace(/\.[^.]+$/, '')}.${extension}`,
            { type: blob.type },
        );

        saved.set(result, { file, edit: look });

        return result;
    }

    async function save() {
        const looks = $state.snapshot(edits);
        const originals = [...files];
        const results: File[] = [];

        saving = true;

        for (const [i, item] of entries.entries()) {
            results.push(
                item.failed
                    ? originals[i]
                    : await render(item, looks[i]).catch(() => originals[i]),
            );
        }

        saving = false;
        onsave(results);
    }
</script>

{#snippet icon(path: string)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path d={path} />
    </svg>
{/snippet}

<div
    bind:this={ref}
    {@attach open}
    data-tlxk="image-editor"
    {...restProps}
    class={cn('flex w-full min-w-0 flex-col gap-4', className)}
>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
    <div
        {@attach measure}
        data-tlxk="image-editor-stage"
        role="application"
        aria-label={text.stage}
        tabindex="0"
        onpointerdown={press}
        onpointermove={move}
        onpointerup={release}
        onpointercancel={release}
        onkeydown={handleKey}
        class="relative grid h-64 cursor-grab touch-none place-items-center overflow-clip rounded-xl bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing sm:h-80"
    >
        <canvas
            {@attach sharpen}
            {@attach drawStage}
            aria-hidden="true"
            class="absolute inset-0 size-full"
        ></canvas>
        {#if entry?.failed}
            <p role="alert" class="px-6 text-center text-sm">{text.error}</p>
        {/if}
    </div>

    {#if entries.length > 1}
        <div class="grid min-w-0 gap-2">
            <fieldset
                class="-mx-1 flex min-w-0 snap-x scroll-px-1 gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:thin]"
            >
                <legend class="sr-only">{text.pictures}</legend>
                {#each entries as item, i (i)}
                    <label
                        class="relative shrink-0 cursor-pointer snap-start rounded-lg bg-muted ring-offset-2 ring-offset-background has-checked:ring-2 has-checked:ring-primary has-focus-visible:ring-3 has-focus-visible:ring-ring"
                    >
                        <input
                            type="radio"
                            name="{uid}-picture"
                            form="{uid}-none"
                            checked={i === current}
                            onchange={() => (current = i)}
                            class="sr-only"
                        />
                        <canvas
                            {@attach drawThumb(item.thumb, edits[i])}
                            width="112"
                            height="112"
                            aria-hidden="true"
                            class="size-14 rounded-lg"
                        ></canvas>
                        <span class="sr-only">{item.file.name}</span>
                    </label>
                {/each}
            </fieldset>
            <label
                class="flex cursor-pointer items-center gap-2 justify-self-start text-sm"
            >
                <input
                    type="checkbox"
                    form="{uid}-none"
                    bind:checked={all}
                    class="size-4 accent-primary"
                />
                {text.all}
            </label>
        </div>
    {/if}

    <SegmentedControl
        label={text.panels}
        bind:value={panel}
        options={[
            { value: 'crop', label: text.crop },
            { value: 'filters', label: text.filters },
            { value: 'adjust', label: text.adjust },
        ]}
        class="self-center"
    />

    <div class="grid min-h-40 content-start gap-3">
        {#if panel === 'crop'}
            <div class="flex flex-wrap items-center justify-between gap-2">
                {#if aspects.length > 1}
                    <fieldset class="flex min-w-0 flex-wrap gap-1">
                        <legend class="sr-only">{text.shape}</legend>
                        {#each aspects as option, i (option.label)}
                            <label
                                class="flex h-9 cursor-pointer items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground has-checked:bg-muted has-checked:text-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                            >
                                <input
                                    type="radio"
                                    name="{uid}-aspect"
                                    form="{uid}-none"
                                    checked={i === edit.aspect}
                                    onchange={() => change({ aspect: i })}
                                    class="sr-only"
                                />
                                {option.label}
                            </label>
                        {/each}
                    </fieldset>
                {/if}
                <div class="flex gap-1">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={text.rotate}
                        title={text.rotate}
                        onclick={rotate}
                    >
                        {@render icon(
                            'M19.5 12a7.5 7.5 0 1 1-2.2-5.3L20 9m0-5v5h-5',
                        )}
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={text.flip}
                        title={text.flip}
                        onclick={mirror}
                    >
                        {@render icon(
                            'M12 3v18M8.5 7 3 17h5.5zm7 0L21 17h-5.5z',
                        )}
                    </Button>
                </div>
            </div>
            <RangeSlider
                label={text.zoom}
                min={1}
                max={4}
                step={0.01}
                format={(value) => `${Math.round(value * 100)}%`}
                bind:value={
                    () => edit.crop.zoom, (zoom) => (edit.crop.zoom = zoom)
                }
            />
            <RangeSlider
                label={text.straighten}
                min={-45}
                max={45}
                step={0.5}
                format={(value) => `${value}°`}
                bind:value={
                    () => edit.crop.angle, (angle) => (edit.crop.angle = angle)
                }
            />
        {:else if panel === 'filters'}
            <fieldset
                class="-mx-1 flex min-w-0 snap-x scroll-px-1 gap-3 overflow-x-auto px-1 pt-1 pb-3 [scrollbar-width:thin]"
            >
                <legend class="sr-only">{text.filter}</legend>
                {#each filters as name (name)}
                    <label
                        class="group/filter relative grid shrink-0 cursor-pointer snap-start justify-items-center gap-1.5 text-xs font-medium text-muted-foreground has-checked:text-foreground"
                    >
                        <input
                            type="radio"
                            name="{uid}-filter"
                            form="{uid}-none"
                            checked={name === edit.filter}
                            onchange={() =>
                                change({ filter: name, strength: 100 })}
                            class="sr-only"
                        />
                        <canvas
                            {@attach drawThumb(entry?.thumb, {
                                ...blank(),
                                aspect: -1,
                                filter: name,
                            })}
                            width="128"
                            height="128"
                            aria-hidden="true"
                            class="size-16 rounded-lg bg-muted ring-offset-2 ring-offset-background group-has-checked/filter:ring-2 group-has-checked/filter:ring-primary group-has-focus-visible/filter:ring-3 group-has-focus-visible/filter:ring-ring"
                        ></canvas>
                        {text[name]}
                    </label>
                {/each}
            </fieldset>
            <RangeSlider
                label={text.strength}
                disabled={edit.filter === 'none'}
                format={(value) => `${value}%`}
                bind:value={
                    () => edit.strength, (strength) => change({ strength })
                }
            />
        {:else}
            <div class="grid gap-3 sm:grid-cols-2">
                {#each adjustments as name (name)}
                    <RangeSlider
                        label={text[name]}
                        min={-100}
                        max={100}
                        bind:value={
                            () => edit.values[name],
                            (value) => adjustBy(name, value)
                        }
                    />
                {/each}
            </div>
        {/if}
    </div>

    <div class="flex flex-wrap items-center gap-2">
        <Button type="button" variant="ghost" onclick={reset} class="mr-auto">
            {text.reset}
        </Button>
        {#if oncancel}
            <Button type="button" variant="outline" onclick={oncancel}>
                {text.cancel}
            </Button>
        {/if}
        <Button
            type="button"
            disabled={!ready || saving}
            aria-busy={saving}
            onclick={save}
        >
            {text.save}
        </Button>
    </div>
</div>
