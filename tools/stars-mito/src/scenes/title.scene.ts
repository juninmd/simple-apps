import Phaser from 'phaser';
import { MapBackdrop } from '../art/map_backdrop';
import { previewKey } from '../art/ship_art';
import { StorageService } from '../services/storage.service';
import { COLORS, textStyle } from '../ui/theme';
import { idleTween, respectReducedMotion } from '../ui/motion';
import { settingsToggles } from '../ui/settings';
import { button, panel } from '../ui/widgets';

const STORY = [
    'A galáxia está em crise.', 'A ORDEM CARMESIM tomou o Senado',
    'e enxames de DRONES-SOMBRA', 'cercam as cidades do Brasil.', '',
    'Um velho COMANDANTE, no caça MITO,', 'sobrevoa o Rio, Brasília, São Paulo,',
    'a Amazônia e as Cataratas', 'para enfrentar a OMNI-ESFERA.', '',
    'Escolha seu alinhamento:', 'LIBERDADE ou ORDEM.',
];
const HEADLINES = [
    'GNN: DRONES-SOMBRA AVISTADOS SOBRE A BAÍA DE GUANABARA',
    'MERCADO: PREÇO DO AÇAÍ DISPARA NO SETOR NORTE',
    'CLIMA: GAROA FORTE NA AVENIDA PAULISTA',
    'RESISTÊNCIA: "O MITO VOLTOU PARA O JOGO"',
    'ALERTA: NEBLINA DENSA NAS CATARATAS DO IGUAÇU',
];

export class TitleScene extends Phaser.Scene {
    private backdrop!: MapBackdrop;

    constructor() {
        super('TitleScene');
    }

    create() {
        respectReducedMotion(this);
        const { width: w, height: h } = this.scale;
        this.backdrop = new MapBackdrop(this, 'map_rio');
        this.add.rectangle(w / 2, h / 2, w, h, COLORS.navy, 0.35).setDepth(-5);

        this.add.text(w / 2, 250, 'THE', textStyle(44, COLORS.white)).setOrigin(0.5);
        const logo = this.add.text(w / 2, 430, 'MYTH\nAWAKENS', { ...textStyle(150, COLORS.yellow), align: 'center', lineSpacing: -20, strokeThickness: 12, stroke: '#006b2b' } as Phaser.Types.GameObjects.Text.TextStyle).setOrigin(0.5);
        idleTween(this, { targets: logo, scale: 1.04, duration: 1800 });
        this.add.text(w / 2, 640, 'EDIÇÃO BRASIL', { ...textStyle(32, COLORS.white), letterSpacing: 12 } as Phaser.Types.GameObjects.Text.TextStyle).setOrigin(0.5);

        const ship = this.add.image(w / 2, 1000, previewKey(this, StorageService.getState().selectedSkin)).setScale(1.12);
        const flame = this.add.particles(0, 0, 'amb_dot', { speedY: { min: 200, max: 320 }, scale: { start: 2.4, end: 0 }, lifespan: 500, tint: 0xffd24d, blendMode: 'ADD' });
        flame.startFollow(ship, 0, 130);
        idleTween(this, { targets: ship, y: 960, x: w / 2 + 25, duration: 2400 });

        button(this, w / 2, 1330, 520, 120, 'JOGAR', () => this.go('HangarScene'), COLORS.green, 56);
        button(this, w / 2, 1480, 380, 84, 'HISTÓRIA', () => this.showStory(), COLORS.blue, 34);

        button(this, w / 2, 1590, 380, 84, 'AJUSTES', () => this.showSettings(), COLORS.blue, 34);

        this.buildTicker();
        this.setupKonami();
        this.cameras.main.fadeIn(500, 0, 0, 0);
    }

    private go(scene: string): void {
        this.cameras.main.fadeOut(400, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => this.scene.start(scene));
    }

    private showStory(): void {
        const { width: w, height: h } = this.scale;
        const layer = this.add.container(0, 0).setDepth(300);
        const dim = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.8).setInteractive();
        const box = panel(this, w / 2, h / 2, w - 120, 900);
        const txt = this.add.text(w / 2, h / 2 - 60, STORY.join('\n'), { ...textStyle(40, COLORS.yellow, false), align: 'center', lineSpacing: 12 } as Phaser.Types.GameObjects.Text.TextStyle).setOrigin(0.5);
        const close = button(this, w / 2, h / 2 + 370, 300, 80, 'FECHAR', () => layer.destroy(), COLORS.blue, 32);
        layer.add([dim, box, txt, close]);
    }

    private showSettings(): void {
        const { width: w, height: h } = this.scale;
        const layer = this.add.container(0, 0).setDepth(300);
        const dim = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.8).setInteractive();
        const box = panel(this, w / 2, h / 2, w - 120, 620);
        const title = this.add.text(w / 2, h / 2 - 230, 'AJUSTES', textStyle(54, COLORS.yellow)).setOrigin(0.5);
        // Reiniciar aplica o movimento reduzido também às animações desta tela.
        const close = button(this, w / 2, h / 2 + 220, 300, 84, 'FECHAR', () => this.scene.restart(), COLORS.blue, 32);
        layer.add([dim, box, title, ...settingsToggles(this, h / 2 - 90), close]);
    }

    private buildTicker(): void {
        const { width: w, height: h } = this.scale;
        this.add.rectangle(w / 2, h - 36, w, 72, COLORS.green).setDepth(100);
        this.add.rectangle(w / 2, h - 72, w, 5, COLORS.yellow).setDepth(100);
        const t = this.add.text(w + 50, h - 36, '', textStyle(28, COLORS.white)).setOrigin(0, 0.5).setDepth(101);
        let i = 0;
        const run = () => {
            t.setText(HEADLINES[i++ % HEADLINES.length] + '   ★   ').setX(w + 50);
            this.tweens.add({ targets: t, x: -t.width - 50, duration: (w + t.width + 100) / 0.22, ease: 'Linear', onComplete: run });
        };
        run();
    }

    private setupKonami(): void {
        const K = Phaser.Input.Keyboard.KeyCodes;
        this.input.keyboard!.createCombo([K.UP, K.UP, K.DOWN, K.DOWN, K.LEFT, K.RIGHT, K.LEFT, K.RIGHT, K.B, K.A], { resetOnWrongKey: true });
        this.input.keyboard!.on('keycombomatch', () => {
            (window as any).secretMode = true;
            this.cameras.main.flash(500, 255, 0, 0);
            const t = this.add.text(this.scale.width / 2, this.scale.height / 2, 'PROTOCOL 17 INITIATED', textStyle(46, COLORS.danger)).setOrigin(0.5).setDepth(400);
            this.tweens.add({ targets: t, alpha: 0, scale: 2, duration: 2000, delay: 500, onComplete: () => t.destroy() });
        });
    }

    update() {
        this.backdrop.update(1.5);
    }
}
