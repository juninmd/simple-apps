import Phaser from 'phaser';
import { COLORS, textStyle } from './theme';

export function panel(scene: Phaser.Scene, x: number, y: number, w: number, h: number, border: number = COLORS.yellow, alpha = 0.88): Phaser.GameObjects.Graphics {
    const g = scene.add.graphics({ x, y });
    g.fillStyle(0x000000, 0.35); g.fillRoundedRect(-w / 2 + 4, -h / 2 + 6, w, h, 20);
    g.fillStyle(COLORS.panel, alpha); g.fillRoundedRect(-w / 2, -h / 2, w, h, 20);
    g.lineStyle(3, border, 1); g.strokeRoundedRect(-w / 2, -h / 2, w, h, 20);
    return g;
}

export function button(scene: Phaser.Scene, x: number, y: number, w: number, h: number, label: string, onClick: () => void,
    fill: number = COLORS.green, size = 38): Phaser.GameObjects.Container {
    const c = scene.add.container(x, y);
    const draw = (hover: boolean) => {
        bg.clear();
        bg.fillStyle(0x000000, 0.4); bg.fillRoundedRect(-w / 2 + 3, -h / 2 + 6, w, h, h / 2);
        bg.fillStyle(hover ? COLORS.greenLight : fill, 1); bg.fillRoundedRect(-w / 2, -h / 2, w, h, h / 2);
        bg.lineStyle(4, COLORS.yellow, 1); bg.strokeRoundedRect(-w / 2, -h / 2, w, h, h / 2);
    };
    const bg = scene.add.graphics();
    draw(false);
    const txt = scene.add.text(0, 0, label, textStyle(size)).setOrigin(0.5);
    const hit = scene.add.rectangle(0, 0, w, h, 0xffffff, 0).setInteractive({ useHandCursor: true });
    // Só clica se o toque começou no próprio botão: um arrasto que termina nele não compra nem navega.
    let pressed = false;
    hit.on('pointerover', () => draw(true));
    hit.on('pointerout', () => { draw(false); c.setScale(1); pressed = false; });
    hit.on('pointerdown', () => { pressed = true; c.setScale(0.95); });
    hit.on('pointerup', () => {
        c.setScale(1);
        if (!pressed) return;
        pressed = false;
        onClick();
    });
    c.add([bg, txt, hit]);
    return c;
}

/** Slim labelled progress bar background; returns the fill rectangle. */
export function bar(scene: Phaser.Scene, x: number, y: number, w: number, h: number, color: number, ratio: number): Phaser.GameObjects.Rectangle {
    scene.add.rectangle(x, y, w, h, 0x000000, 0.55).setOrigin(0, 0.5).setStrokeStyle(2, COLORS.muted, 0.8);
    return scene.add.rectangle(x, y, Math.max(0, w * ratio), h, color).setOrigin(0, 0.5);
}

export function screenTitle(scene: Phaser.Scene, title: string, sub: string): void {
    const w = scene.scale.width;
    scene.add.text(w / 2, 90, title, { ...textStyle(54, COLORS.yellow), letterSpacing: 3 } as Phaser.Types.GameObjects.Text.TextStyle).setOrigin(0.5);
    scene.add.text(w / 2, 150, sub, textStyle(24, COLORS.muted, false)).setOrigin(0.5);
    scene.add.rectangle(w / 2, 188, 300, 6, COLORS.green).setOrigin(0.5);
}
