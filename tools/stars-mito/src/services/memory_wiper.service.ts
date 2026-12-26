import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class MemoryWiperService {
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, enemies: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;

        if (anyScene.isWipingData) return;

        anyScene.isWipingData = true;

        scene.cameras.main.flash(300, 200, 200, 200); // White flash
        scene.cameras.main.shake(200, 0.02);

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y - 30, "DATA PURGE INITIATED!", '#ff0000', 30);
        }

        // Apply grey overlay (static/deleted footage effect)
        const staticOverlay = scene.add.rectangle(scene.scale.width / 2, scene.scale.height / 2, scene.scale.width, scene.scale.height, 0x555555);
        staticOverlay.setAlpha(0.4);
        staticOverlay.setDepth(20);

        // Flickering effect for overlay
        scene.tweens.add({
            targets: staticOverlay,
            alpha: { from: 0.2, to: 0.5 },
            duration: 100,
            yoyo: true,
            repeat: -1
        });

        anyScene.staticOverlay = staticOverlay;
        anyScene.wipeEndTime = scene.time.now + 10000; // 10 seconds duration

        // Scramble score text initially
        if (anyScene.scoreText) {
            anyScene.scoreText.setText("SCORE: [DELETED]");
            anyScene.scoreText.setTint(0xff0000);
        }

        // Fade out all current enemies without giving points
        enemies.getChildren().slice().forEach((enemyObj: any) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy && enemy.active) {
                // Disable collision so they don't hurt the player while fading
                if (enemy.body) enemy.body.enable = false;

                scene.tweens.add({
                    targets: enemy,
                    alpha: 0,
                    scale: 0,
                    duration: 500,
                    onComplete: () => {
                        enemy.destroy();
                    }
                });
            }
        });
    }

    static update(scene: GameScene, time: number) {
        const anyScene = scene as any;
        if (anyScene.isWipingData) {
            // Keep scrambling score randomly
            if (time % 10 < 2 && anyScene.scoreText) {
                const garbage = Math.random().toString(36).substring(2, 8).toUpperCase();
                anyScene.scoreText.setText(`SCORE: ${garbage}`);
            }

            // End effect
            if (time > anyScene.wipeEndTime) {
                anyScene.isWipingData = false;
                if (anyScene.staticOverlay) {
                    anyScene.staticOverlay.destroy();
                    anyScene.staticOverlay = null;
                }

                if (anyScene.scoreText) {
                    anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                    anyScene.scoreText.clearTint();
                }

                if (anyScene.createFloatingText && anyScene.player) {
                    anyScene.createFloatingText(anyScene.player.x, anyScene.player.y - 30, "SYSTEM RESTORED.", '#00ff00', 25);
                }
            }
        }
    }

    static collectTape(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, tape: Phaser.Physics.Arcade.Sprite) {
        tape.destroy();
        const anyScene = scene as any;

        anyScene.score += 250;

        if (!anyScene.isWipingData && anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "RECORDS RECOVERED!", '#00ff00', 20);
        }

        scene.cameras.main.shake(100, 0.01);
    }
}
