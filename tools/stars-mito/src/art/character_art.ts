import Phaser from 'phaser';
import { Ctx, paintTexture, poly, ellipse, glow, noGlow } from './canvas';

const eye = (ctx: Ctx, x: number, y: number, r: number, color: string): void => {
    glow(ctx, color, r * 2);
    ellipse(ctx, x, y, r, r, color);
    noGlow(ctx);
    ellipse(ctx, x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.3, '#ffffff');
};

function enemy(ctx: Ctx): void {
    const body = ctx.createLinearGradient(0, 0, 40, 40);
    body.addColorStop(0, '#3a3f4a'); body.addColorStop(1, '#0b0c10');
    poly(ctx, [[0, 8], [12, 2], [14, 38], [2, 30]], body);
    poly(ctx, [[40, 8], [28, 2], [26, 38], [38, 30]], body);
    ctx.strokeStyle = '#ff2a2a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(2, 9); ctx.lineTo(13, 4); ctx.moveTo(38, 9); ctx.lineTo(27, 4); ctx.stroke();
    ellipse(ctx, 20, 20, 10, 10, '#15171c');
    ctx.strokeStyle = '#555b69'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(20, 20, 10, 0, 7); ctx.stroke();
    eye(ctx, 20, 20, 4, '#ff2a2a');
}

function boss(ctx: Ctx): void {
    const sphere = ctx.createRadialGradient(46, 40, 8, 60, 60, 60);
    sphere.addColorStop(0, '#4a4f5c'); sphere.addColorStop(0.6, '#1c1e25'); sphere.addColorStop(1, '#050507');
    ellipse(ctx, 60, 60, 58, 58, sphere);
    ctx.strokeStyle = '#ff2a2a'; ctx.lineWidth = 3; glow(ctx, '#ff2a2a', 10);
    ctx.beginPath(); ctx.ellipse(60, 60, 58, 14, -0.25, 0, Math.PI * 2); ctx.stroke();
    noGlow(ctx);
    ctx.fillStyle = '#2b2e38';
    for (let i = 0; i < 12; i++) ctx.fillRect(14 + i * 8, 90 + (i % 2) * 4, 5, 5);
    ellipse(ctx, 60, 52, 20, 20, '#0d0e12');
    ctx.strokeStyle = '#555b69'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(60, 52, 20, 0, 7); ctx.stroke();
    eye(ctx, 60, 52, 9, '#ff1e1e');
}

function globista(ctx: Ctx): void {
    const g = ctx.createRadialGradient(14, 12, 3, 20, 20, 20);
    g.addColorStop(0, '#d56bff'); g.addColorStop(1, '#4b0a6e');
    ellipse(ctx, 20, 20, 19, 19, g);
    ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(20, 20, 19, 7, 0, 0, 7); ctx.ellipse(20, 20, 7, 19, 0, 0, 7); ctx.stroke();
}

function leech(ctx: Ctx): void {
    ctx.strokeStyle = '#ff3b3b'; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        ctx.beginPath(); ctx.moveTo(15 + Math.cos(a) * 8, 15 + Math.sin(a) * 8);
        ctx.lineTo(15 + Math.cos(a + 0.3) * 14, 15 + Math.sin(a + 0.3) * 14); ctx.stroke();
    }
    ellipse(ctx, 15, 15, 9, 9, '#9e0b0b');
    eye(ctx, 15, 15, 3.5, '#ffd0d0');
}

function probe(ctx: Ctx): void {
    ellipse(ctx, 18, 18, 15, 15, '#07080b');
    ctx.strokeStyle = '#6a7080'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(18, 18, 16, 0, 7); ctx.stroke();
    eye(ctx, 18, 18, 6, '#ff2020');
}

function bullet(ctx: Ctx): void {
    glow(ctx, '#7dff7d', 6);
    const g = ctx.createLinearGradient(0, 0, 0, 20);
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#19e34f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(2, 0, 4, 20, 2); ctx.fill();
    noGlow(ctx);
}

export function generateCharacterArt(scene: Phaser.Scene): void {
    paintTexture(scene, 'enemy', 40, 40, enemy);
    paintTexture(scene, 'boss', 120, 120, boss);
    paintTexture(scene, 'globista', 40, 40, globista);
    paintTexture(scene, 'leech_drone', 30, 30, leech);
    paintTexture(scene, 'stf_probe', 36, 36, probe);
    paintTexture(scene, 'bullet', 8, 20, bullet);
}
