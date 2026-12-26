import Phaser from 'phaser';
import { COLORS, textStyle } from './theme';

/** Static HUD chrome (top ribbon, bar tracks, labels). Dynamic fills stay in the scene. */
export function buildHudFrame(scene: Phaser.Scene): Phaser.GameObjects.Text {
    const w = scene.scale.width;
    const g = scene.add.graphics().setDepth(18);
    g.fillStyle(COLORS.navy, 0.62); g.fillRect(0, 0, w, 112);
    g.fillStyle(COLORS.green, 1); g.fillRect(0, 112, w, 4);
    g.fillStyle(COLORS.yellow, 1); g.fillRect(0, 116, w, 3);
    // bar tracks
    g.fillStyle(0x000000, 0.55);
    g.fillRoundedRect(14, 44, 232, 24, 8);
    g.fillRoundedRect(14, 74, 232, 16, 8);
    g.lineStyle(2, COLORS.muted, 0.8);
    g.strokeRoundedRect(14, 44, 232, 24, 8);
    g.strokeRoundedRect(14, 74, 232, 16, 8);
    scene.add.text(252, 45, 'CRÉD', textStyle(16, COLORS.blueLight)).setDepth(20);
    scene.add.text(252, 72, 'VERDADE', textStyle(16, COLORS.yellow)).setDepth(20);
    return scene.add.text(w / 2, 40, 'CREDITS: 0', textStyle(22, COLORS.white)).setOrigin(0.5, 0).setDepth(20);
}

/** Pause control on the ribbon; the hit area is larger than the drawing for thumbs. */
export function buildPauseButton(scene: Phaser.Scene, onPause: () => void): void {
    const x = scene.scale.width - 250, y = 56;
    const g = scene.add.graphics().setDepth(20);
    g.fillStyle(COLORS.blue, 0.9); g.fillRoundedRect(x - 36, y - 36, 72, 72, 18);
    g.lineStyle(3, COLORS.yellow, 1); g.strokeRoundedRect(x - 36, y - 36, 72, 72, 18);
    g.fillStyle(COLORS.white, 1); g.fillRect(x - 15, y - 18, 10, 36); g.fillRect(x + 5, y - 18, 10, 36);
    scene.add.rectangle(x, y, 104, 104, 0xffffff, 0).setDepth(21).setInteractive({ useHandCursor: true })
        .on('pointerdown', onPause);
}
