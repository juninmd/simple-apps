import { AerialSpec, Noise, RGB, smooth, mix } from './terrain';
import { Ctx } from './canvas';

const TAU = Math.PI * 2;
const halfW = (v: number, n: Noise): number => 0.13 + 0.08 * Math.cos(TAU * (v - 0.5)) + (n.fbm(v, 0.5, 9, 1, 3) - 0.5) * 0.05;
const fall = (v: number): number => smooth(0.47, 0.6, v) * (1 - smooth(0.6, 0.66, v));

export const iguacu: AerialSpec = {
    seed: 59,
    relief: 5,
    canopy(u, v, n) { return Math.abs(u - 0.5) - halfW(v, n) > 0.016 ? 0.97 : 0; },
    crowns: { count: 22000, rMin: 5, rMax: 11, palette: [[26, 88, 38], [38, 108, 46], [20, 70, 34], [60, 124, 52], [30, 92, 52]] },
    height(u, v, n) {
        const d = Math.abs(u - 0.5) - halfW(v, n);
        const level = v < 0.5 ? 0.42 : v > 0.62 ? 0.08 : 0.42 - ((v - 0.5) / 0.12) * 0.34;
        if (d < 0) return level;
        return 0.55 + n.fbm(u, v, 24, 40, 4) * 0.5 + smooth(0, 0.08, d) * 0.15;
    },
    color(u, v, h, n): RGB {
        const d = Math.abs(u - 0.5) - halfW(v, n);
        if (d < 0) {
            const f = fall(v), streak = n.fbm(u, v, 160, 14, 3);
            const upstream = mix([74, 100, 66], [120, 104, 72], n.fbm(u, v, 30, 50, 4));
            const base = v > 0.62 ? mix([48, 138, 124], [22, 82, 98], smooth(0.62, 0.9, v)) : upstream;
            const foam = Math.max(f * (0.7 + streak * 0.5), smooth(0.55, 0.85, streak) * (v > 0.55 && v < 0.7 ? 0.7 : 0));
            return mix(base, [246, 250, 252], Math.min(1, foam));
        }
        if (d < 0.01) return [92, 90, 82];
        const t = n.fbm(u, v, 18, 30, 4), c = n.fbm(u, v, 90, 150, 2);
        return mix([18, 66, 30], [60, 118, 46], t * 0.8 + c * 0.35);
    },
    overlay(ctx: Ctx, n: Noise, rnd) {
        // Garganta do Diabo: ferradura de água com névoa
        const cx = 540, cy = 1080;
        for (let r = 150; r > 70; r -= 10) {
            ctx.strokeStyle = `rgba(250,252,255,${0.25 + rnd() * 0.5})`; ctx.lineWidth = 14;
            ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(20,40,40,.5)'; ctx.beginPath(); ctx.arc(cx, cy + 16, 54, 0, Math.PI); ctx.fill();
        for (let i = 0; i < 22; i++) {
            const x = cx + (rnd() - 0.5) * 260, y = cy + 20 + rnd() * 240, r = 50 + rnd() * 70;
            const g = ctx.createRadialGradient(x, y, 0, x, y, r);
            g.addColorStop(0, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        }
        // arco-íris na névoa
        ['#ff5050', '#ffb030', '#ffee55', '#55e07a', '#55aaff', '#9a6bff'].forEach((c, i) => {
            ctx.strokeStyle = c; ctx.globalAlpha = 0.22; ctx.lineWidth = 7;
            ctx.beginPath(); ctx.arc(cx + 40, cy + 260, 170 - i * 7, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
        });
        ctx.globalAlpha = 1;
        // passarela dos mirantes
        ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx + 330, 700); ctx.bezierCurveTo(cx + 300, 900, cx + 120, 1010, cx + 20, 1080); ctx.stroke();
        ctx.fillStyle = '#c9c9c9'; ctx.fillRect(cx + 10, cy - 8, 40, 16);
    },
};
