import { AerialSpec, Noise, RGB, smooth, mix } from './terrain';
import { Ctx } from './canvas';

const TAU = Math.PI * 2;
const river = (v: number, n: Noise): number => 0.5 + 0.17 * Math.sin(TAU * v) + 0.06 * Math.sin(TAU * 2 * v + 1.3) + (n.fbm(v, 0.2, 5, 1, 2) - 0.5) * 0.06;
const width = (v: number): number => 0.17 + 0.03 * Math.sin(TAU * v * 2);

export const amazonia: AerialSpec = {
    seed: 47,
    relief: 3.4,
    canopy(u, v, n) { return Math.abs(u - river(v, n)) - width(v) > 0.014 ? 0.97 : 0; },
    crowns: { count: 26000, rMin: 5, rMax: 12, palette: [[24, 84, 34], [34, 104, 40], [18, 66, 30], [58, 122, 44], [44, 96, 36]] },
    height(u, v, n) {
        const d = Math.abs(u - river(v, n)) - width(v);
        return d < 0 ? 0 : 0.35 + n.fbm(u, v, 80, 140, 3) * 0.55 + smooth(0, 0.05, d) * 0.1;
    },
    color(u, v, h, n): RGB {
        const rc = river(v, n), d = Math.abs(u - rc) - width(v);
        if (d < 0) {
            // Encontro das Águas: Rio Negro (escuro) x Solimões (barrento)
            const swirl = n.fbm(u, v, 14, 24, 4) * 0.08;
            const side = smooth(-0.015, 0.015, (u - rc) + swirl - 0.02);
            const col = mix([22, 28, 30], [150, 122, 84], side);
            const ripple = n.fbm(u, v, 90, 160, 2) * 18;
            return [col[0] + ripple, col[1] + ripple, col[2] + ripple];
        }
        if (d < 0.012) return [196, 176, 128]; // praia de rio
        const t = n.fbm(u, v, 40, 70, 3), crown = smooth(0.3, 0.9, h);
        const dry = mix([16, 62, 26], [48, 112, 40], t);
        return mix(dry, [86, 150, 54], crown * 0.6);
    },
    overlay(ctx: Ctx, n, rnd) {
        // árvores emergentes floridas
        for (let i = 0; i < 40; i++) {
            const x = rnd() * 1080, y = rnd() * 1920, v = y / 1920;
            if (Math.abs(x / 1080 - river(v, n)) < width(v) + 0.02) continue;
            ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(x + 6, y + 7, 9, 0, 7); ctx.fill();
            ctx.fillStyle = ['#cdb23e', '#c8678f', '#c9c49a'][i % 3]; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(x, y, 7 + rnd() * 3, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        }
        // Teatro Amazonas numa clareira na margem
        const ty = 1000, tx = (river(ty / 1920, n) - width(ty / 1920) - 0.12) * 1080;
        ctx.fillStyle = '#b9a98a'; ctx.fillRect(tx - 120, ty - 100, 240, 200);
        ctx.fillStyle = '#7fae68'; ctx.fillRect(tx - 112, ty + 40, 224, 52);
        ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(tx - 78, ty - 70, 150, 100);
        ctx.fillStyle = '#e7b3a3'; ctx.fillRect(tx - 80, ty - 78, 150, 100);
        const cols = ['#ffd400', '#1c9a3a', '#1d4fd8'];
        for (let i = 0; i < 18; i++) {
            ctx.fillStyle = cols[i % 3]; ctx.beginPath(); ctx.moveTo(tx - 5, ty - 30);
            ctx.arc(tx - 5, ty - 30, 40, (i / 18) * TAU, ((i + 1) / 18) * TAU); ctx.fill();
        }
        // barcos regionais com esteira
        for (let i = 0; i < 6; i++) {
            const y = rnd() * 1920, x = river(y / 1920, n) * 1080 + (rnd() - 0.5) * 200;
            const g = ctx.createLinearGradient(x, y, x, y - 110); g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 16, y - 110); ctx.lineTo(x + 16, y - 110); ctx.fill();
            ctx.fillStyle = '#f4f1ea'; ctx.fillRect(x - 5, y - 12, 10, 24); ctx.fillStyle = '#2b6cb0'; ctx.fillRect(x - 5, y - 6, 10, 8);
        }
    },
};
