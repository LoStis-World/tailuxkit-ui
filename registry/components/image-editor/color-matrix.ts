export type ColorMatrix = number[];

export type ColorAdjustments = {
    brightness: number;
    contrast: number;
    saturation: number;
    warmth: number;
};

const LUMA = [0.2126, 0.7152, 0.0722];

function channels(
    red: number,
    green: number,
    blue: number,
    offset = 0,
): ColorMatrix {
    return [red, 0, 0, offset, 0, green, 0, offset, 0, 0, blue, offset];
}

export function tone(shadows: number[], lights: number[]): ColorMatrix {
    return shadows.flatMap((dark, row) => [
        ...[0, 1, 2].map((column) => (column === row ? lights[row] - dark : 0)),
        dark,
    ]);
}

export function fadeIn(matrix: ColorMatrix, strength: number): ColorMatrix {
    return channels(1, 1, 1).map(
        (value, i) => value + (matrix[i] - value) * strength,
    );
}

export function brightness(amount: number): ColorMatrix {
    return channels(amount, amount, amount);
}

export function contrast(amount: number): ColorMatrix {
    return channels(amount, amount, amount, (1 - amount) / 2);
}

export function warmth(amount: number): ColorMatrix {
    return channels(1 + amount * 0.15, 1 + amount * 0.02, 1 - amount * 0.15);
}

export function saturation(amount: number): ColorMatrix {
    return [0, 1, 2].flatMap((row) => [
        ...LUMA.map(
            (weight, column) =>
                weight * (1 - amount) + (row === column ? amount : 0),
        ),
        0,
    ]);
}

export function tint(color: number[]): ColorMatrix {
    return color.flatMap((value) => {
        const dark = value * 0.35;
        const light = 0.85 + value * 0.15;

        return [...LUMA.map((weight) => weight * (light - dark)), dark];
    });
}

export function combine(...matrices: ColorMatrix[]): ColorMatrix {
    return matrices.reduce(
        (first, next) =>
            [0, 1, 2].flatMap((row) =>
                [0, 1, 2, 3].map(
                    (column) =>
                        next[row * 4] * first[column] +
                        next[row * 4 + 1] * first[4 + column] +
                        next[row * 4 + 2] * first[8 + column] +
                        (column === 3 ? next[row * 4 + 3] : 0),
                ),
            ),
        channels(1, 1, 1),
    );
}

export function adjust(values: ColorAdjustments): ColorMatrix {
    return combine(
        brightness(1 + values.brightness / 200),
        contrast(1 + values.contrast / 150),
        saturation(1 + values.saturation / 100),
        warmth(values.warmth / 100),
    );
}

export function applyMatrix(
    context: CanvasRenderingContext2D,
    matrix: ColorMatrix,
    x: number,
    y: number,
    width: number,
    height: number,
): void {
    if (combine(matrix).every((value, i) => value === (i % 5 ? 0 : 1))) {
        return;
    }

    const image = context.getImageData(x, y, width, height);
    const { data } = image;
    const [a, b, c, d, e, f, g, h, i, j, k, l] = matrix;

    for (let at = 0; at < data.length; at += 4) {
        const red = data[at];
        const green = data[at + 1];
        const blue = data[at + 2];

        data[at] = a * red + b * green + c * blue + d * 255;
        data[at + 1] = e * red + f * green + g * blue + h * 255;
        data[at + 2] = i * red + j * green + k * blue + l * 255;
    }

    context.putImageData(image, x, y);
}
