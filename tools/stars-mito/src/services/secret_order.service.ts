import Phaser from 'phaser';

export class SecretOrderService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemies: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.isSecretOrderActive) return;

        anyScene.isSecretOrderActive = true;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "SECRET BROTHERHOOD PROTOCOL", '#ffd700', 30);
        }

        // Draw an esoteric overlay background (checkerboard/pyramid hint)
        const overlay = scene.add.graphics();
        overlay.setDepth(0);
        overlay.fillStyle(0x000000, 0.4);
        overlay.fillRect(0, 0, scene.scale.width, scene.scale.height);

        // Draw some grid lines to simulate a Masonic/Esoteric temple floor
        overlay.lineStyle(2, 0xffd700, 0.3);
        for (let i = 0; i < scene.scale.width; i += 50) {
            overlay.lineBetween(i, 0, i, scene.scale.height);
        }
        for (let j = 0; j < scene.scale.height; j += 50) {
            overlay.lineBetween(0, j, scene.scale.width, j);
        }

        // Save original speeds and make enemies orbit the player
        enemies.getChildren().forEach((enemyObj: any) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy && enemy.active) {
                // Save original movement to restore later
                enemy.setData('originalVy', enemy.body.velocity.y);
                enemy.setData('originalVx', enemy.body.velocity.x);
                enemy.setVelocity(0, 0);
                enemy.setTint(0xffd700); // Golden tint for brotherhood

                // Simple orbit logic using tweens
                const radius = 100 + Math.random() * 50;
                const angle = Math.random() * Math.PI * 2;

                const tween = scene.tweens.addCounter({
                    from: angle,
                    to: angle + Math.PI * 2,
                    duration: 4000,
                    repeat: -1,
                    onUpdate: (tween) => {
                        if (enemy && enemy.active && anyScene.isSecretOrderActive) {
                            const currentAngle = tween.getValue();
                            enemy.setPosition(
                                player.x + Math.cos(currentAngle) * radius,
                                player.y + Math.sin(currentAngle) * radius
                            );
                        }
                    }
                });

                // Store the tween to stop it later
                enemy.setData('orbitTween', tween);
            }
        });

        // Passive score generation while active
        const scoreTimer = scene.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => {
                if (anyScene.isSecretOrderActive) {
                    anyScene.score += 50;
                    if (anyScene.scoreText) {
                        anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                    }
                    if (anyScene.createFloatingText) {
                        anyScene.createFloatingText(player.x, player.y - 30, "+50 BROTHERHOOD TRIBUTE", '#ffd700', 15);
                    }
                } else {
                    scoreTimer.remove();
                }
            }
        });

        // Deactivate after 12 seconds
        scene.time.delayedCall(12000, () => {
            SecretOrderService.deactivate(scene, enemies, overlay);
        });

        // Save the overlay on the scene to destroy it on breakage
        anyScene.secretOrderOverlay = overlay;
    }

    static deactivate(scene: Phaser.Scene, enemies: Phaser.Physics.Arcade.Group, overlay: Phaser.GameObjects.Graphics) {
        const anyScene = scene as any;
        if (!anyScene.isSecretOrderActive) return;

        anyScene.isSecretOrderActive = false;
        if (overlay) overlay.destroy();

        if (anyScene.createFloatingText && anyScene.player) {
            anyScene.createFloatingText(anyScene.player.x, anyScene.player.y, "BROTHERHOOD BETRAYED!", '#ff0000', 25);
        }

        // Restore enemies
        enemies.getChildren().forEach((enemyObj: any) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy && enemy.active) {
                enemy.clearTint();

                // Stop the orbit tween to prevent memory leak
                const tween = enemy.getData('orbitTween');
                if (tween) {
                    tween.stop();
                    enemy.setData('orbitTween', null);
                }

                // Restore velocity
                enemy.setVelocity(
                    enemy.getData('originalVx') || 0,
                    enemy.getData('originalVy') || (anyScene.gameSpeed || 200)
                );
            }
        });
    }

    // Called when the player shoots an enemy while secret order is active
    static breakOrder(scene: Phaser.Scene, enemies: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.isSecretOrderActive) {
            SecretOrderService.deactivate(scene, enemies, anyScene.secretOrderOverlay);
        }
    }
}
