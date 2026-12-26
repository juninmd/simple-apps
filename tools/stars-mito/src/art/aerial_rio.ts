import { AerialSpec, Noise, RGB, smooth, mix, wrapD } from './terrain';
import { Ctx } from './canvas';

const coast = (v: number, n: Noise): number => 0.44 + (n.fbm(v, 0.3, 3, 1, 3) - 0.5) * 0.3;
const peak = (u: number, v: number, cu: number, cv: number, r: number): number =>
    Math.exp(-((u - cu) ** 2 + wrapD(v, cv) ** 2 * 0.3) / (r * r));

export const rio: AerialSpec = {
    seed: 11,
    relief: 6,
    canopy(u, v, n) {
        const c = coast(v, n), land = u < c - 0.025 ? 1 : 0;
        const near = Math.hypot((u - 0.14) * 1080, wrapD(v, 0.62) * 1920) < 190 || u < c - 0.4;
        const sugar = peak(u, v, 0.5, 0.26, 0.04) > 0.3;
        return sugar ? 0.9 : land * (near ? 0.95 : 0.05);
    },
    crowns: { count: 14000, rMin: 4, rMax: 9, palette: [[28, 86, 40], [40, 106, 46], [22, 70, 34], [66, 124, 54]] },
    height(u, v, n) {
        const c = coast(v, n), inland = smooth(c, c - 0.25, u);
        const land = u < c ? 0.12 + inland * 0.5 * n.fbm(u, v, 5, 8, 5) : 0;
        const cristo = peak(u, v, 0.14, 0.62, 0.09), sugar = peak(u, v, 0.5, 0.26, 0.04);
        return land * 0.5 + cristo * 0.9 + sugar * 0.8;
    },
    color(u, v, h, n): RGB {
        const c = coast(v, n), d = c - u, wave = n.fbm(u, v, 40, 70, 3);
        const sugar = peak(u, v, 0.5, 0.26, 0.04);
        if (d < 0 && sugar < 0.22) {
            const depth = smooth(0, 0.35, -d);
            const col = mix([60, 170, 170], [12, 70, 115], depth);
            const glint = Math.pow(wave, 6) * 90;
            return [col[0] + glint, col[1] + glint, col[2] + glint];
        }
        if (d < 0.012 && sugar < 0.22) return [226, 208, 160];
        if (h > 0.7 && n.fbm(u, v, 30, 30, 2) > 0.45) return [150, 145, 138];
        const g = n.fbm(u, v, 60, 90, 3);
        return mix([28, 82, 38], [70, 120, 56], g * smooth(0.1, 0.6, h + 0.3));
    },
    overlay(ctx: Ctx, n, rnd) {
        const W = 1080, H = 1920;
        const c = (v: number) => coast(v / H, n) * W;
        // Avenida Atlântica + calçadão de ondas
        for (let y = 0; y < H; y += 6) {
            const x = c(y) - 22;
            ctx.fillStyle = Math.floor(y / 12) % 2 ? '#f2efe6' : '#2a2a2e';
            ctx.fillRect(x - 12, y, 12, 6);
            ctx.fillStyle = '#3b3b40'; ctx.fillRect(x - 40, y, 22, 6);
        }
        // espuma da arrebentação e areia molhada
        for (let y = 0; y < H; y += 3) {
            const x = c(y) + 3;
            ctx.fillStyle = `rgba(255,255,255,${0.35 + rnd() * 0.4})`; ctx.fillRect(x + rnd() * 6, y, 4 + rnd() * 8, 3);
            ctx.fillStyle = 'rgba(120,100,70,.25)'; ctx.fillRect(x - 12, y, 12, 3);
        }
        // estrada em zigue-zague até o Corcovado
        ctx.strokeStyle = 'rgba(70,70,74,.9)'; ctx.lineWidth = 4; ctx.beginPath();
        for (let a = 0; a < 18; a += 0.15) ctx.lineTo(0.14 * W + Math.cos(a) * (150 - a * 7), 0.62 * H + Math.sin(a) * (110 - a * 5));
        ctx.stroke();
        // quarteirões da cidade com sombras longas
        for (let y = 20; y < H - 20; y += 34) {
            const edge = c(y) - 70;
            for (let x = edge; x > edge - 330; x -= 30 + rnd() * 10) {
                if (rnd() < 0.12 || Math.hypot(x - 0.14 * W, y - 0.62 * H) < 195) continue;
                const w = 18 + rnd() * 12, hgt = 14 + rnd() * 14, roof = 175 + rnd() * 60;
                const tall = rnd() * rnd() * 22;
                ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + 4 + tall * 0.5, y + 4 + tall * 0.7, w, hgt);
                ctx.fillStyle = rnd() < 0.2 ? `rgb(${190 + rnd() * 40},${110 + rnd() * 30},${90})` : `rgb(${roof},${roof - 8},${roof - 20})`;
                ctx.fillRect(x, y, w, hgt);
            }
        }
        // barcos com esteira
        for (let i = 0; i < 16; i++) {
            const y = rnd() * H, x = c(y) + 120 + rnd() * 380;
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, y, 4, 9, 0, 0, 7); ctx.fill();
            const g = ctx.createLinearGradient(x, y, x, y - 90); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x - 7, y - 70); ctx.lineTo(x + 7, y - 70); ctx.fill();
        }
        // Cristo Redentor visto de cima: cruz + sombra
        const cx = 0.14 * W, cy = 0.62 * H;
        ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(cx + 4, cy + 3, 30, 5); ctx.fillRect(cx + 4, cy + 3, 5, 36);
        ctx.fillStyle = '#f3f0ea'; ctx.fillRect(cx - 14, cy - 3, 28, 6); ctx.fillRect(cx - 3, cy - 14, 6, 34);
    },
};
