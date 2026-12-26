import Phaser from 'phaser';
import { VoiceService } from '../services/voice.service';
import { settingsToggles } from '../ui/settings';
import { COLORS, textStyle } from '../ui/theme';
import { button, panel } from '../ui/widgets';
import type { GameScene } from './game.scene';

/** Aberta por cima da partida, que fica congelada até CONTINUAR. */
export class PauseScene extends Phaser.Scene {
    constructor() {
        super('PauseScene');
    }

    create() {
        const { width: w, height: h } = this.scale;
        VoiceService.stop();
        this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.7).setInteractive();
        panel(this, w / 2, h / 2, w - 120, 960);
        this.add.text(w / 2, h / 2 - 380, 'PAUSA', textStyle(72, COLORS.yellow)).setOrigin(0.5);
        settingsToggles(this, h / 2 - 220);
        button(this, w / 2, h / 2 + 130, 640, 130, 'CONTINUAR', () => this.resumeRun(), COLORS.green, 52);
        button(this, w / 2, h / 2 + 300, 640, 96, 'SAIR PARA O HANGAR', () => this.leave(), COLORS.blue, 34);
        this.add.text(w / 2, h / 2 + 405, 'Os créditos da partida são guardados ao sair.', textStyle(24, COLORS.muted, false)).setOrigin(0.5);
        this.input.keyboard!.on('keydown-P', () => this.resumeRun());
        this.input.keyboard!.on('keydown-ESC', () => this.resumeRun());
    }

    private resumeRun(): void {
        this.scene.resume('GameScene');
        this.scene.stop();
    }

    private leave(): void {
        (this.scene.get('GameScene') as GameScene).triggerGameOver();
        this.scene.stop();
    }
}
