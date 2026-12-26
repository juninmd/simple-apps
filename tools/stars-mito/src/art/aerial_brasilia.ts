import { AerialSpec, Noise, RGB, smooth, mix } from './terrain';
import { Ctx } from './canvas';

const lake = (v: number, n: Noise): number => 0.8 + (n.fbm(v, 0.7, 4, 1, 3) - 0.5) * 0.16;

function ministries(ctx: Ctx, rnd: () => number): void {
    for (let y = 30; y < 1920; y += 150) {
        for (const side of [-1, 1]) {
            const x = 540 + side * 118 - (side < 0 ? 44 : 0);
            ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x + 6, y + 6, 44, 112);
            ctx.fillStyle = '#ece8dc'; ctx.fillRect(x, y, 44, 112);
            ctx.fillStyle = '#c9c4b6'; ctx.fillRect(x + 18, y + 8, 8, 96);
            if (rnd() < 0.3) { ctx.fillStyle = '#3f7fb5'; ctx.fillRect(x + 4, y + 4, 36, 6); }
        }
    }
}

function congresso(ctx: Ctx): void {
    const cx = 540, cy = 960;
    ctx.fillStyle = '#d9d2c0'; ctx.fillRect(cx - 190, cy - 170, 380, 340);
    ctx.fillStyle = '#7fae68'; ctx.fillRect(cx - 170, cy + 40, 340, 110);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(cx - 150, cy - 110, 320, 56);
    ctx.fillStyle = '#f1eee6'; ctx.fillRect(cx - 160, cy - 118, 320, 40);
    [-26, 10].forEach(dx => { // torres gêmeas
        ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(cx + dx + 14, cy - 120, 60, 26);
        ctx.fillStyle = '#f7f5ef'; ctx.fillRect(cx + dx, cy - 126, 18, 36);
    });
    ctx.fillStyle = '#4c8f5a'; ctx.beginPath(); ctx.arc(cx + 100, cy - 70, 38, 0, 7); ctx.fill(); // cúpula
    ctx.fillStyle = '#e8e4da'; ctx.beginPath(); ctx.arc(cx - 100, cy - 70, 38, 0, 7); ctx.fill(); // tigela
    ctx.fillStyle = '#9fa89a'; ctx.beginPath(); ctx.arc(cx - 100, cy - 70, 26, 0, 7); ctx.fill();
}

function catedral(ctx: Ctx): void {
    const cx = 250, cy = 1330;
    ctx.fillStyle = '#bdb6a2'; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, 7); ctx.fill();
    ctx.fillStyle = '#7fae68'; ctx.beginPath(); ctx.arc(cx, cy, 100, 0, 7); ctx.fill();
    ctx.fillStyle = '#5b7fa8'; ctx.beginPath(); ctx.arc(cx, cy, 52, 0, 7); ctx.fill();
    ctx.strokeStyle = '#f5f2ea'; ctx.lineWidth = 7;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14); ctx.lineTo(cx + Math.cos(a) * 56, cy + Math.sin(a) * 56); ctx.stroke();
    }
}

export const brasilia: AerialSpec = {
    seed: 23,
    relief: 4,
    canopy(u, v, n) { return u > 0.66 && u < lake(v, n) - 0.02 ? 0.3 : u > 0.62 ? 0 : 0.02; },
    crowns: { count: 9000, rMin: 4, rMax: 8, palette: [[92, 112, 52], [74, 104, 48], [112, 120, 62], [60, 92, 44]] },
    height(u, v, n) { return u > lake(v, n) ? 0 : 0.35 + n.fbm(u, v, 4, 6, 4) * 0.3; },
    color(u, v, h, n): RGB {
        const d = u - lake(v, n);
        if (d > 0) return mix([70, 140, 160], [25, 85, 130], smooth(0, 0.12, d));
        if (d > -0.012) return [205, 185, 140];
        const t = n.fbm(u, v, 30, 50, 4);
        return mix([168, 150, 84], [112, 130, 62], t);
    },
    overlay(ctx: Ctx, n, rnd) {
        // superquadras (Asa Sul/Norte)
        for (let x = 30; x < 380; x += 86) for (let y = 20; y < 1900; y += 112) {
            ctx.fillStyle = '#6a9a58'; ctx.fillRect(x, y, 74, 98);
            ctx.fillStyle = '#4f7e44'; for (let k = 0; k < 6; k++) ctx.beginPath(), ctx.arc(x + 8 + rnd() * 58, y + 8 + rnd() * 80, 8, 0, 7), ctx.fill();
            for (let b = 0; b < 3; b++) { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x + 8 + 4, y + 10 + b * 28 + 4, 56, 12); ctx.fillStyle = '#efe9dc'; ctx.fillRect(x + 8, y + 10 + b * 28, 56, 12); }
        }
        // Eixo Monumental
        ctx.fillStyle = '#4b4f55'; ctx.fillRect(540 - 80, 0, 160, 1920);
        ctx.fillStyle = '#86b46f'; ctx.fillRect(540 - 64, 0, 128, 1920);
        ctx.strokeStyle = '#e8e8e8'; ctx.setLineDash([22, 22]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(540 - 76, 0); ctx.lineTo(540 - 76, 1920); ctx.moveTo(540 + 76, 0); ctx.lineTo(540 + 76, 1920); ctx.stroke(); ctx.setLineDash([]);
        ministries(ctx, rnd); congresso(ctx); catedral(ctx);
    },
};
