import Phaser from 'phaser';

export type Ctx = CanvasRenderingContext2D;
export type Stop = [number, string];

/** Draws into a (re)created canvas texture so repeated calls replace the old art. */
export function paintTexture(scene: Phaser.Scene, key: string, w: number, h: number, draw: (ctx: Ctx) => void): void {
    if (scene.textures.exists(key)) scene.textures.remove(key);
    const tex = scene.textures.createCanvas(key, w, h);
    if (!tex) return;
    draw(tex.getContext());
    tex.refresh();
}

export function vGrad(ctx: Ctx, y0: number, y1: number, stops: Stop[]): CanvasGradient {
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    stops.forEach(([t, c]) => g.addColorStop(t, c));
    return g;
}

export function poly(ctx: Ctx, pts: number[][], fill: string | CanvasGradient): void {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
}

export function ellipse(ctx: Ctx, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient): void {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
}

/** Small deterministic PRNG so generated scenery is identical on every boot. */
export function seeded(seed: number): () => number {
    let s = seed >>> 0;
    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
    };
}

export function glow(ctx: Ctx, color: string, blur: number): void {
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
}

export function noGlow(ctx: Ctx): void {
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
}
