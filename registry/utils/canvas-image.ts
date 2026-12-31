import { on } from 'svelte/events';

export function drawCover(
    context: CanvasRenderingContext2D,
    image: HTMLImageElement,
    width: number,
    height: number,
): void {
    const { naturalWidth, naturalHeight } = image;
    const { objectFit, objectPosition } = getComputedStyle(image);
    const [left, top] = (objectPosition || '50% 50%')
        .split(' ')
        .map(parseFloat);
    const fit = objectFit === 'contain' ? Math.min : Math.max;
    const scale = fit(width / naturalWidth, height / naturalHeight);
    const fullWidth = naturalWidth * scale;
    const fullHeight = naturalHeight * scale;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.drawImage(
        image,
        (width - fullWidth) * (left / 100),
        (height - fullHeight) * (top / 100),
        fullWidth,
        fullHeight,
    );
}

export function layer(
    width: number,
    height: number,
): CanvasRenderingContext2D | null {
    const canvas = document.createElement('canvas');

    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));

    return canvas.getContext('2d');
}

export function onImageSize(
    image: HTMLImageElement,
    canvas: HTMLCanvasElement,
    run: (width: number, height: number) => void,
): () => void {
    let width = 0;
    let height = 0;

    function measure() {
        if (!image.complete || !image.naturalWidth || !canvas.offsetWidth) {
            return;
        }

        const ratio = Math.min(2, window.devicePixelRatio || 1);

        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        canvas.getContext('2d')?.scale(ratio, ratio);
        run(width, height);
    }

    const resize = new ResizeObserver(() => {
        if (canvas.offsetWidth !== width || canvas.offsetHeight !== height) {
            measure();
        }
    });

    resize.observe(canvas);

    const off = on(image, 'load', measure);

    return () => {
        resize.disconnect();
        off();
    };
}

export function lightOf(
    image: HTMLImageElement,
    columns: number,
    rows: number,
    width = columns,
    height = rows,
): Float32Array | null {
    const sample = layer(columns, rows)!;
    const light = new Float32Array(columns * rows * 2);
    let low = 1;
    let high = 0;

    sample.scale(columns / width, rows / height);
    drawCover(sample, image, width, height);

    try {
        const { data } = sample.getImageData(0, 0, columns, rows);

        for (let i = 0; i < columns * rows; i++) {
            light[i * 2] =
                (data[i * 4] * 0.2126 +
                    data[i * 4 + 1] * 0.7152 +
                    data[i * 4 + 2] * 0.0722) /
                255;
            light[i * 2 + 1] = data[i * 4 + 3] / 255;

            if (light[i * 2 + 1] > 0.5) {
                low = Math.min(low, light[i * 2]);
                high = Math.max(high, light[i * 2]);
            }
        }
    } catch {
        return null;
    }

    const span = Math.max(0.1, high - low);

    for (let i = 0; i < light.length; i += 2) {
        light[i] = Math.min(1, Math.max(0, (light[i] - low) / span));
    }

    return light;
}

export function inkIsLight(canvas: HTMLCanvasElement): boolean {
    const probe = layer(1, 1)!;

    probe.fillStyle = getComputedStyle(canvas).color;
    probe.fillRect(0, 0, 1, 1);

    const [red, green, blue] = probe.getImageData(0, 0, 1, 1).data;

    return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 127;
}
