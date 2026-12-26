import Phaser from 'phaser';
import { MapBackdrop } from '../art/map_backdrop';
import { BrazilMap, MAPS } from '../data/maps';
import { COLORS, textStyle } from '../ui/theme';
import { button, panel, screenTitle } from '../ui/widgets';

export class SectorScene extends Phaser.Scene {
    private backdrop!: MapBackdrop;

    constructor() {
        super('SectorScene');
    }

    create() {
        const w = this.scale.width;
        this.backdrop = new MapBackdrop(this, 'map_sp');
        this.add.rectangle(w / 2, this.scale.height / 2, w, this.scale.height, COLORS.navy, 0.62).setDepth(-5);
        screenTitle(this, 'MAPAS DO BRASIL', 'Escolha a zona de combate');
        MAPS.forEach((m, i) => this.createCard(m, 420 + i * 290));
        button(this, w / 2, this.scale.height - 80, 520, 84, '‹ VOLTAR AO HANGAR', () => this.scene.start('HangarScene'), COLORS.blue, 30);
        this.cameras.main.fadeIn(300, 0, 0, 0);
    }

    private createCard(m: BrazilMap, y: number): void {
        const w = this.scale.width, c = this.add.container(w / 2, y);
        const card = panel(this, 0, 0, w - 80, 262, m.accent);
        const thumb = this.add.image(-w / 2 + 60 + 230, 0, `${m.id}_thumb`).setScale(0.97);
        const frame = this.add.rectangle(thumb.x, 0, 446, 252).setStrokeStyle(3, m.accent);
        const tx = thumb.x + 250;
        const name = this.add.text(tx, -78, m.name, { ...textStyle(30), wordWrap: { width: 300 } }).setOrigin(0, 0.5);
        const place = this.add.text(tx, -22, m.place, textStyle(22, m.accent));
        const desc = this.add.text(tx, 12, m.desc, { ...textStyle(19, COLORS.muted, false), wordWrap: { width: 300 } });
        const threat = this.add.text(tx, 96, `⚠ ${m.threat}`, textStyle(20, COLORS.danger));
        const hit = this.add.rectangle(0, 0, w - 80, 262, 0xffffff, 0).setInteractive({ useHandCursor: true });
        c.add([card, thumb, frame, name, place.setOrigin(0, 0.5), desc, threat.setOrigin(0, 0.5), hit]);
        // Como no button(): só lança se o toque começou neste cartão, não num arrasto que termina nele.
        let pressed = false;
        hit.on('pointerover', () => this.tweens.add({ targets: c, scale: 1.03, duration: 120 }));
        hit.on('pointerout', () => { pressed = false; this.tweens.add({ targets: c, scale: 1, duration: 120 }); });
        hit.on('pointerdown', () => { pressed = true; });
        hit.on('pointerup', () => { if (pressed) this.launch(m); });
    }

    private launch(m: BrazilMap): void {
        this.cameras.main.fadeOut(400, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => this.scene.start('GameScene', { sector: m.id }));
    }

    update() {
        this.backdrop.update(1);
    }
}
