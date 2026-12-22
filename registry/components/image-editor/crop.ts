export type Crop = {
    zoom: number;
    angle: number;
    turns: number;
    flip: boolean;
    x: number;
    y: number;
};

export type Picture = {
    source: CanvasImageSource;
    width: number;
    height: number;
};

export type Placement = {
    scale: number;
    x: number;
    y: number;
};

export function turnedSize(picture: Picture, turns: number): [number, number] {
    return turns % 2
        ? [picture.height, picture.width]
        : [picture.width, picture.height];
}

export function turn(x: number, y: number, degrees: number): [number, number] {
    const angle = (degrees * Math.PI) / 180;

    return [
        x * Math.cos(angle) - y * Math.sin(angle),
        x * Math.sin(angle) + y * Math.cos(angle),
    ];
}

export function place(picture: Picture, crop: Crop, ratio: number): Placement {
    const [width, height] = turnedSize(picture, crop.turns);
    const angle = (Math.abs(crop.angle) * Math.PI) / 180;
    const frameHeight = 1 / ratio;
    const across = Math.cos(angle) + frameHeight * Math.sin(angle);
    const down = Math.sin(angle) + frameHeight * Math.cos(angle);
    const scale = Math.max(across / width, down / height) * crop.zoom;
    const roomX = Math.max(0, (width * scale - across) / 2);
    const roomY = Math.max(0, (height * scale - down) / 2);

    return {
        scale,
        x: Math.min(roomX, Math.max(-roomX, crop.x)),
        y: Math.min(roomY, Math.max(-roomY, crop.y)),
    };
}

export function drawCrop(
    context: CanvasRenderingContext2D,
    picture: Picture,
    crop: Crop,
    placement: Placement,
    centerX: number,
    centerY: number,
    frameWidth: number,
): void {
    const scale = placement.scale * frameWidth;

    context.save();
    context.translate(centerX, centerY);
    context.rotate((crop.angle * Math.PI) / 180);
    context.translate(placement.x * frameWidth, placement.y * frameWidth);
    context.scale(crop.flip ? -scale : scale, scale);
    context.rotate((crop.turns * Math.PI) / 2);
    context.drawImage(
        picture.source,
        -picture.width / 2,
        -picture.height / 2,
        picture.width,
        picture.height,
    );
    context.restore();
}
