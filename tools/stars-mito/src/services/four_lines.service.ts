import Phaser from 'phaser';

export class FourLinesService {
    static init(scene: Phaser.Scene) {
        // Init properties on the scene
        (scene as any).isWithinFourLines = false;
        (scene as any).fourLinesBox = new Phaser.Geom.Rectangle(0, 0, 0, 0);
        (scene as any).fourLinesGraphics = scene.add.graphics();
        (scene as any).fourLinesGraphics.setDepth(15);
    }

    static triggerFourLines(scene: Phaser.Scene, player: any) {
        if (!player || !player.active) return;

        // Subtle nod: The "four lines" safe zone
        (scene as any).createFloatingText(player.x, player.y, "QUADRANT PROTOCOL ACTIVE!", '#00ff00', 25);
        scene.cameras.main.flash(300, 0, 255, 0);

        const state = scene as any;
        state.isWithinFourLines = true;

        // Create the initial safe zone box around the player
        const boxWidth = 300;
        const boxHeight = 300;
        state.fourLinesBox.setTo(player.x - boxWidth / 2, player.y - boxHeight / 2, boxWidth, boxHeight);

        // Draw the box
        this.drawBox(state.fourLinesGraphics, state.fourLinesBox);

        scene.tweens.killTweensOf(state.fourLinesBox);

        // Add a tween to shrink the box over 10 seconds
        scene.tweens.add({
            targets: state.fourLinesBox,
            width: 50,
            height: 50,
            x: '+=' + (boxWidth - 50) / 2,
            y: '+=' + (boxHeight - 50) / 2,
            duration: 10000,
            onUpdate: () => {
                if (state.isWithinFourLines) {
                    this.drawBox(state.fourLinesGraphics, state.fourLinesBox);
                }
            },
            onComplete: () => {
                this.endFourLines(scene);
            }
        });
    }

    private static drawBox(graphics: Phaser.GameObjects.Graphics, box: Phaser.Geom.Rectangle) {
        graphics.clear();
        graphics.lineStyle(4, 0x00ff00, 0.8);
        graphics.strokeRect(box.x, box.y, box.width, box.height);
        // Add corner highlights
        graphics.fillStyle(0x00ff00, 1);
        const s = 8;
        graphics.fillRect(box.x - s/2, box.y - s/2, s, s);
        graphics.fillRect(box.right - s/2, box.y - s/2, s, s);
        graphics.fillRect(box.x - s/2, box.bottom - s/2, s, s);
        graphics.fillRect(box.right - s/2, box.bottom - s/2, s, s);
    }

    static endFourLines(scene: Phaser.Scene) {
        const state = scene as any;
        if (state.isWithinFourLines) {
            state.isWithinFourLines = false;
            state.fourLinesGraphics.clear();
            scene.tweens.killTweensOf(state.fourLinesBox);
            state.createFloatingText(scene.cameras.main.width/2, scene.cameras.main.height/2, "PROTOCOL ENDED", '#ff0000', 20);
        }
    }

    static updateFourLines(scene: Phaser.Scene, player: any, enemiesGroup: Phaser.Physics.Arcade.Group) {
        const state = scene as any;
        if (!state.isWithinFourLines) return;
        if (!enemiesGroup) return;

        // Check if player stepped out of the four lines
        if (!Phaser.Geom.Rectangle.Contains(state.fourLinesBox, player.x, player.y)) {
            // Player left the lines! Cancel immediately
            this.endFourLines(scene);
            state.createFloatingText(player.x, player.y, "STEPPED OUT OF LINE!", '#ff0000', 25);
            scene.cameras.main.shake(200, 0.02);
            return;
        }

        // Destroy enemies that enter the four lines
        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active) {
                // Approximate collision with the box
                if (Phaser.Geom.Intersects.RectangleToRectangle(enemy.getBounds(), state.fourLinesBox)) {
                    state.createExplosion(enemy.x, enemy.y);
                    enemy.setActive(false);
                    enemy.setVisible(false);
                    enemy.body.enable = false;
                    state.score += 20;
                    if (state.scoreText) state.scoreText.setText(`SCORE: ${state.score}`);
                }
            }
            return true;
        });
    }
}
