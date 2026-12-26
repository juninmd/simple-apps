import Phaser from 'phaser';
import { paintTexture } from './canvas';
import { AerialSpec, W, H, paintAerial, paintClouds } from './terrain';
import { rio } from './aerial_rio';
import { brasilia } from './aerial_brasilia';
import { sp } from './aerial_sp';
import { amazonia } from './aerial_amazonia';
import { iguacu } from './aerial_iguacu';
import { BrazilMap, MAPS, getMap } from '../data/maps';

const SPECS: Record<string, AerialSpec> = { map_rio: rio, map_brasilia: brasilia, map_sp: sp, map_amazonia: amazonia, map_iguacu: iguacu };
const CLOUD_COVER: Record<string, number> = { map_rio: 0.64, map_brasilia: 0.7, map_sp: 0.66, map_amazonia: 0.58, map_iguacu: 0.62 };

export function generateMapArt(scene: Phaser.Scene): void {
    MAPS.forEach((m, i) => {
        if (SPECS[m.id]) paintAerial(scene, `${m.id}_ground`, SPECS[m.id]);
        paintClouds(scene, `${m.id}_clouds`, 40 + i, CLOUD_COVER[m.id]);
        if (SPECS[m.id]) {
            const ground = scene.textures.get(`${m.id}_ground`).getSourceImage() as CanvasImageSource;
            paintTexture(scene, `${m.id}_thumb`, 460, 260, ctx => ctx.drawImage(ground, 0, m.thumbY, W, 612, 0, 0, 460, 260));
        }
    });
    paintTexture(scene, 'amb_dot', 8, 8, c => {
        const g = c.createRadialGradient(4, 4, 0, 4, 4, 4);
        g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = g; c.fillRect(0, 0, 8, 8);
    });
}

/** Top-down aerial scenery scrolling under the player, with parallax clouds and ambient particles. */
export class MapBackdrop {
    private layers: [Phaser.GameObjects.TileSprite, number][] = [];

    constructor(scene: Phaser.Scene, mapId: string, depth = -20) {
        const m = getMap(mapId);
        const ground = scene.add.tileSprite(W / 2, H / 2, W, H, `${m.id}_ground`).setDepth(depth);
        const clouds = scene.add.tileSprite(W / 2, H / 2, W, H, `${m.id}_clouds`).setTileScale(2, 2).setDepth(depth + 2);
        this.layers.push([ground, 1.4], [clouds, 2.6]);
        this.addAmbient(scene, m, depth + 3);
    }

    private addAmbient(scene: Phaser.Scene, m: BrazilMap, depth: number): void {
        const cfg: Record<string, Phaser.Types.GameObjects.Particles.ParticleEmitterConfig> = {
            birds: { speedY: { min: 40, max: 90 }, speedX: { min: -30, max: 30 }, scale: { start: 0.9, end: 0.3 }, tint: 0x20202a, lifespan: 9000, frequency: 900 },
            dust: { speedY: { min: 30, max: 70 }, speedX: { min: -50, max: -10 }, scale: { start: 0.7, end: 0.2 }, tint: 0xffe6b0, lifespan: 9000, frequency: 300, alpha: 0.4 },
            rain: { speedY: { min: 900, max: 1100 }, speedX: -60, scaleX: 0.12, scaleY: 1.4, tint: 0xdde8ff, lifespan: 1800, frequency: 60, alpha: 0.28 },
            fireflies: { speedY: { min: 20, max: 60 }, speedX: { min: -25, max: 25 }, scale: { start: 1.0, end: 0 }, tint: 0xfff2a0, lifespan: 4000, frequency: 260, alpha: 0.5 },
            mist: { speedY: { min: 20, max: 60 }, scale: { start: 3, end: 6 }, tint: 0xffffff, lifespan: 7000, frequency: 450, alpha: { start: 0.12, end: 0 } },
        };
        scene.add.particles(0, 0, 'amb_dot', { x: { min: 0, max: W }, y: -20, ...cfg[m.ambient] }).setDepth(depth);
    }

    update(speedFactor = 1): void {
        this.layers.forEach(([layer, v]) => { layer.tilePositionY -= v * speedFactor; });
    }
}
