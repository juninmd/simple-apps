import Phaser from 'phaser';
import { Ctx, paintTexture, seeded } from './canvas';

export type RGB = [number, number, number];
export interface Noise {
    /** Seamlessly tiling fractal noise in 0..1; u,v in [0,1) with integer base frequencies fx,fy. */
    fbm(u: number, v: number, fx: number, fy: number, octaves?: number): number;
}
export interface AerialSpec {
    seed: number;
    height(u: number, v: number, n: Noise): number;
    color(u: number, v: number, h: number, n: Noise): RGB;
    relief: number;
    /** Probability (0..1) of an individual tree crown at u,v. */
    canopy?(u: number, v: number, n: Noise): number;
    crowns?: { count: number; palette: RGB[]; rMin: number; rMax: number };
    overlay(ctx: Ctx, n: Noise, rnd: () => number): void;
}

export const W = 1080, H = 1920;
const RW = 540, RH = 960;
export const smooth = (a: number, b: number, x: number): number => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** Distance on a wrapped 0..1 axis. */
export const wrapD = (a: number, b: number): number => { const d = Math.abs(a - b); return Math.min(d, 1 - d); };

export function makeNoise(seed: number): Noise {
    const r = seeded(seed), g = new Float32Array(256 * 256);
    for (let i = 0; i < g.length; i++) g[i] = r();
    const val = (x: number, y: number, px: number, py: number): number => {
        const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
        const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
        const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px, y0 = ((yi % py) + py) % py, y1 = (y0 + 1) % py;
        const a = g[(y0 & 255) * 256 + (x0 & 255)], b = g[(y0 & 255) * 256 + (x1 & 255)];
        const c = g[(y1 & 255) * 256 + (x0 & 255)], d = g[(y1 & 255) * 256 + (x1 & 255)];
        return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
    return {
        fbm(u, v, fx, fy, octaves = 4) {
            let sum = 0, amp = 0.5, norm = 0, f = 1;
            for (let o = 0; o < octaves; o++, f *= 2, amp *= 0.5) {
                sum += amp * val(u * fx * f, v * fy * f, fx * f, fy * f); norm += amp;
            }
            return sum / norm;
        },
    };
}

/** Renders height + colour fields with hillshading to a small canvas, upscaled onto the big one. */
function renderGround(spec: AerialSpec, n: Noise): HTMLCanvasElement {
    const h = new Float32Array(RW * RH);
    for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) h[j * RW + i] = spec.height(i / RW, j / RH, n);
    const small = document.createElement('canvas');
    small.width = RW; small.height = RH;
    const sctx = small.getContext('2d')!, img = sctx.createImageData(RW, RH);
    for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) {
        const k = j * RW + i, l = h[j * RW + (i + RW - 1) % RW], r = h[j * RW + (i + 1) % RW];
        const t = h[((j + RH - 1) % RH) * RW + i], b = h[((j + 1) % RH) * RW + i];
        const shade = Math.min(1.45, Math.max(0.55, 1 + spec.relief * ((l - r) + (t - b))));
        const c = spec.color(i / RW, j / RH, h[k], n);
        img.data[k * 4] = c[0] * shade; img.data[k * 4 + 1] = c[1] * shade; img.data[k * 4 + 2] = c[2] * shade; img.data[k * 4 + 3] = 255;
    }
    sctx.putImageData(img, 0, 0);
    return small;
}

/** Individual tree crowns with drop shadows: the main cue that makes vegetation read as satellite imagery. */
function scatterCrowns(ctx: Ctx, spec: AerialSpec, n: Noise, rnd: () => number): void {
    const cfg = spec.crowns;
    if (!cfg || !spec.canopy) return;
    const draw = (x: number, y: number, r: number, c: RGB): void => {
        ctx.fillStyle = 'rgba(5,15,5,.34)'; ctx.beginPath(); ctx.arc(x + r * 0.5, y + r * 0.6, r, 0, 7); ctx.fill();
        ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,200,.16)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.35, r * 0.55, 0, 7); ctx.fill();
    };
    for (let i = 0; i < cfg.count; i++) {
        const x = rnd() * W, y = rnd() * H;
        if (rnd() > spec.canopy(x / W, y / H, n)) continue;
        const r = cfg.rMin + rnd() * (cfg.rMax - cfg.rMin), k = cfg.palette[Math.floor(rnd() * cfg.palette.length)], j = 0.85 + rnd() * 0.3;
        const c: RGB = [k[0] * j, k[1] * j, k[2] * j];
        draw(x, y, r, c);
        if (y < r * 2) draw(x, y + H, r, c); else if (y > H - r * 2) draw(x, y - H, r, c);
    }
}

/** Sensor look: slight haze, contrast curve, desaturation and fine grain at full resolution. */
function satelliteGrade(ctx: Ctx, rnd: () => number): void {
    const img = ctx.getImageData(0, 0, W, H), d = img.data;
    for (let k = 0; k < d.length; k += 4) {
        const grain = (rnd() - 0.5) * 14, luma = d[k] * 0.3 + d[k + 1] * 0.59 + d[k + 2] * 0.11;
        for (let c = 0; c < 3; c++) {
            let v = d[k + c] * 0.9 + luma * 0.1;
            v = (v - 118) * 1.1 + 118 + (c === 2 ? 5 : c === 1 ? 2 : 0) + grain;
            d[k + c] = v < 0 ? 0 : v > 255 ? 255 : v;
        }
    }
    ctx.putImageData(img, 0, 0);
}

export function paintAerial(scene: Phaser.Scene, key: string, spec: AerialSpec): void {
    const n = makeNoise(spec.seed), small = renderGround(spec, n), rnd = seeded(spec.seed + 1);
    paintTexture(scene, key, W, H, ctx => {
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(small, 0, 0, W, H);
        scatterCrowns(ctx, spec, n, rnd);
        spec.overlay(ctx, n, rnd);
        satelliteGrade(ctx, rnd);
    });
}

/** Cloud sheet (transparent, with offset ground shadow) at half size; tile it with tileScale 2. */
export function paintClouds(scene: Phaser.Scene, key: string, seed: number, cover: number): void {
    const n = makeNoise(seed), c = document.createElement('canvas');
    c.width = RW; c.height = RH;
    const cx = c.getContext('2d')!, img = cx.createImageData(RW, RH);
    for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) {
        const a = smooth(cover, cover + 0.2, n.fbm(i / RW, j / RH, 3, 5, 5));
        const k = (j * RW + i) * 4;
        img.data[k] = img.data[k + 1] = img.data[k + 2] = 255; img.data[k + 3] = a * 150;
    }
    cx.putImageData(img, 0, 0);
    paintTexture(scene, key, RW, RH, ctx => {
        ctx.globalAlpha = 0.28; ctx.filter = 'brightness(0) blur(3px)';
        ctx.drawImage(c, 26, 38); ctx.drawImage(c, 26 - RW, 38); ctx.drawImage(c, 26, 38 - RH); ctx.drawImage(c, 26 - RW, 38 - RH);
        ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.drawImage(c, 0, 0);
    });
}
