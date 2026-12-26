import Phaser from 'phaser';
import { Ctx, paintTexture, poly, ellipse, glow, noGlow } from './canvas';
import { ShipSkin, getSkin } from '../data/skins';

function pattern(ctx: Ctx, skin: ShipSkin): void {
    ctx.save();
    ctx.globalAlpha = 0.85;
    if (skin.pattern === 'spots') {
        ctx.fillStyle = skin.trim;
        [[25, 30, 3], [21, 42, 2.5], [29, 46, 2.5], [10, 44, 3], [40, 44, 3], [16, 35, 2], [34, 36, 2]]
            .forEach(([x, y, r]) => ellipse(ctx, x, y, r, r * 0.8, skin.trim));
    } else if (skin.pattern === 'stripes') {
        ctx.fillStyle = skin.trim;
        [26, 33, 40].forEach(y => { ctx.fillRect(18, y, 14, 2); });
    } else if (skin.pattern === 'feathers') {
        [[4, 48], [9, 53], [46, 48], [41, 53]].forEach(([x, y]) =>
            poly(ctx, [[x, y - 8], [x + 3, y], [x, y + 7], [x - 3, y]], skin.trim));
    } else if (skin.pattern === 'star') {
        poly(ctx, [[25, 36], [27, 41], [32, 41], [28, 44], [30, 49], [25, 46], [20, 49], [22, 44], [18, 41], [23, 41]], skin.trim);
    }
    ctx.restore();
}

export function drawShip(ctx: Ctx, skin: ShipSkin): void {
    // engine glow
    glow(ctx, skin.engine, 8);
    ellipse(ctx, 18, 56, 3, 3, skin.engine);
    ellipse(ctx, 32, 56, 3, 3, skin.engine);
    noGlow(ctx);
    // wings
    const wing = ctx.createLinearGradient(0, 24, 50, 60);
    wing.addColorStop(0, skin.wing[0]);
    wing.addColorStop(1, skin.wing[1]);
    poly(ctx, [[20, 24], [1, 52], [4, 59], [18, 52], [23, 40]], wing);
    poly(ctx, [[30, 24], [49, 52], [46, 59], [32, 52], [27, 40]], wing);
    // fuselage
    const hull = ctx.createLinearGradient(15, 0, 35, 0);
    hull.addColorStop(0, skin.hull[0]);
    hull.addColorStop(0.5, skin.hull[1]);
    hull.addColorStop(1, skin.hull[0]);
    poly(ctx, [[25, 0], [32, 18], [34, 46], [29, 56], [21, 56], [16, 46], [18, 18]], hull);
    pattern(ctx, skin);
    // trim line + nose
    ctx.strokeStyle = skin.trim;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(25, 3); ctx.lineTo(32, 18); ctx.moveTo(25, 3); ctx.lineTo(18, 18); ctx.stroke();
    // canopy
    const can = ctx.createLinearGradient(0, 12, 0, 30);
    can.addColorStop(0, '#ffffff'); can.addColorStop(0.3, skin.canopy); can.addColorStop(1, '#000000');
    ellipse(ctx, 25, 22, 4.5, 9, can);
}

export function drawWingman(ctx: Ctx, skin: ShipSkin): void {
    poly(ctx, [[15, 0], [29, 22], [22, 20], [15, 25], [8, 20], [1, 22]], skin.hull[0]);
    poly(ctx, [[15, 6], [22, 20], [15, 24], [8, 20]], skin.hull[1]);
    ellipse(ctx, 15, 13, 2.5, 4, skin.canopy);
    glow(ctx, skin.engine, 6);
    ctx.fillStyle = skin.engine; ctx.fillRect(12, 25, 6, 4);
    noGlow(ctx);
}

/** (Re)generates the 'player' and 'wingman' textures for the chosen skin. */
export function applySkin(scene: Phaser.Scene, skinId: string): void {
    const skin = getSkin(skinId);
    paintTexture(scene, 'player', 50, 60, ctx => drawShip(ctx, skin));
    paintTexture(scene, 'wingman', 30, 30, ctx => drawWingman(ctx, skin));
}

/** Separate texture so the hangar can preview skins without touching the equipped 'player' texture. */
export function previewKey(scene: Phaser.Scene, skinId: string): string {
    const key = `skin_prev_${skinId}`;
    if (!scene.textures.exists(key)) paintTexture(scene, key, 200, 240, ctx => { ctx.scale(4, 4); drawShip(ctx, getSkin(skinId)); });
    return key;
}
