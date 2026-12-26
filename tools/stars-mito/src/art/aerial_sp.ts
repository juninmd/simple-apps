import { AerialSpec, RGB, mix } from './terrain';
import { Ctx } from './canvas';

const AVE_X = 500;

function block(ctx: Ctx, x: number, y: number, w: number, h: number, rnd: () => number, tall: number): void {
    const k = rnd(), g = 120 + rnd() * 80;
    const roof = k < 0.62 ? [g, g - 2, g - 7] : k < 0.78 ? [150 + rnd() * 20, 96 + rnd() * 14, 80] : k < 0.9 ? [78, 98 + rnd() * 14, 118] : [222, 222, 216];
    const sh = 6 + tall * 26;
    ctx.fillStyle = 'rgba(10,10,20,.42)';
    ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + sh, y + sh * 1.2); ctx.lineTo(x + w + sh, y + h + sh * 1.2); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x + sh, y + h + sh * 1.2); ctx.fill();
    ctx.fillStyle = `rgb(${roof[0]},${roof[1]},${roof[2]})`; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x + 4, y + 4, w * 0.35, h * 0.3); ctx.fillRect(x + w * 0.55, y + h * 0.5, w * 0.3, h * 0.35);
    if (tall > 0.6) { ctx.fillStyle = '#7a7a82'; ctx.fillRect(x + w / 2 - 4, y + h / 2 - 4, 8, 8); }
}

function paulista(ctx: Ctx, rnd: () => number): void {
    ctx.fillStyle = '#3a3b40'; ctx.fillRect(AVE_X - 34, 0, 68, 1920);
    ctx.strokeStyle = '#e6c84a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(AVE_X, 0); ctx.lineTo(AVE_X, 1920); ctx.stroke();
    for (let y = 0; y < 1920; y += 14) if (rnd() < 0.2) { ctx.fillStyle = ['#c0392b', '#ecf0f1', '#2c3e50', '#f1c40f'][Math.floor(rnd() * 4)]; ctx.fillRect(AVE_X - 28 + rnd() * 50, y, 8, 12); }
    // MASP: vão livre com viga vermelha
    const y = 900;
    ctx.fillStyle = '#d7d3cb'; ctx.fillRect(AVE_X + 40, y - 20, 200, 150);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(AVE_X + 66, y + 14, 150, 50);
    ctx.fillStyle = '#d4202a'; ctx.fillRect(AVE_X + 56, y + 20, 150, 46);
    ctx.fillStyle = '#f0f4f8'; ctx.fillRect(AVE_X + 76, y + 32, 110, 22);
    // Parque Trianon
    ctx.fillStyle = '#4e8f4a'; ctx.fillRect(AVE_X - 230, 1250, 190, 200);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(20,${80 + rnd() * 60},30,.9)`; ctx.beginPath(); ctx.arc(AVE_X - 225 + rnd() * 180, 1255 + rnd() * 190, 9 + rnd() * 8, 0, 7); ctx.fill(); }
}

/** Random boundaries that tile [0,total] exactly, so the texture stays seamless when scrolled. */
function splits(total: number, min: number, max: number, rnd: () => number): number[] {
    const cuts = [0];
    while (cuts[cuts.length - 1] < total) cuts.push(cuts[cuts.length - 1] + min + rnd() * (max - min));
    const k = total / cuts[cuts.length - 1];
    return cuts.map(c => c * k);
}

function fill(ctx: Ctx, x: number, y: number, w: number, h: number, depth: number, mid: number, rnd: () => number): void {
    if (depth === 0 || w < 30 || h < 30 || rnd() < 0.22) {
        if (w < 40 && rnd() < 0.07) { // piscina
            ctx.fillStyle = '#d8d8d0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#4aa8c8'; ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
        } else block(ctx, x, y, w, h, rnd, rnd() * mid);
        return;
    }
    const t = 0.35 + rnd() * 0.3;
    if (w > h) { fill(ctx, x, y, w * t - 2, h, depth - 1, mid, rnd); fill(ctx, x + w * t + 2, y, w * (1 - t) - 2, h, depth - 1, mid, rnd); }
    else { fill(ctx, x, y, w, h * t - 2, depth - 1, mid, rnd); fill(ctx, x, y + h * t + 2, w, h * (1 - t) - 2, depth - 1, mid, rnd); }
}

export const sp: AerialSpec = {
    seed: 31,
    relief: 1,
    height() { return 0; },
    color(u, v, _h, n): RGB { return mix([46, 46, 50], [66, 64, 62], n.fbm(u, v, 60, 100, 2)); },
    overlay(ctx: Ctx, _n, rnd) {
        const sides: [number, number][] = [[0, 432], [568, 1080]];
        sides.forEach(([x0, x1]) => {
            const cols = splits(x1 - x0, 70, 140, rnd).map(c => c + x0), rows = splits(1920, 66, 130, rnd);
            for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < cols.length - 1; i++) {
                const gap = 6 + rnd() * 9, mid = 1 - Math.min(1, Math.abs(cols[i] - AVE_X) / 520);
                fill(ctx, cols[i] + gap, rows[j] + gap, cols[i + 1] - cols[i] - gap * 2, rows[j + 1] - rows[j] - gap * 2, 2, mid, rnd);
                ctx.fillStyle = 'rgba(40,110,40,.85)';
                for (let t = 0; t < 3; t++) { ctx.beginPath(); ctx.arc(cols[i] + rnd() * (cols[i + 1] - cols[i]), rows[j] + gap * 0.5, 2.5 + rnd() * 2, 0, 7); ctx.fill(); }
            }
        });
        paulista(ctx, rnd);
    },
};
