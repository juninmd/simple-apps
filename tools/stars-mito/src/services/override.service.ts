import Phaser from 'phaser';

export class OverrideService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemies: Phaser.Physics.Arcade.Group, analogReceipts: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;

        if (anyScene.isOverrideActive) return;
        anyScene.isOverrideActive = true;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "ANALOG OVERRIDE ACTIVE!", '#ffa500', 30);
        }

        scene.cameras.main.shake(500, 0.02);

        // Glitch active enemies and freeze them
        const affectedEnemies: Phaser.Physics.Arcade.Sprite[] = [];
        enemies.getChildren().forEach((enemyObj: any) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy && enemy.active) {
                enemy.setVelocity(0, 0); // Freeze
                enemy.setTint(0xffa500); // Orange glitch tint
                affectedEnemies.push(enemy);

                // Add a small glitching tween
                scene.tweens.add({
                    targets: enemy,
                    x: enemy.x + Phaser.Math.Between(-5, 5),
                    y: enemy.y + Phaser.Math.Between(-5, 5),
                    duration: 50,
                    yoyo: true,
                    repeat: 60 // 3 seconds
                });
            }
        });

        // After 3 seconds, destroy them and turn them into receipts
        scene.time.delayedCall(3000, () => {
            affectedEnemies.forEach((enemy) => {
                if (enemy && enemy.active) {
                    const x = enemy.x;
                    const y = enemy.y;

                    enemy.destroy();

                    // Spawn analog receipt
                    const receipt = analogReceipts.get(x, y, 'analog_receipt');
                    if (receipt) {
                        receipt.setActive(true);
                        receipt.setVisible(true);
                        receipt.setVelocityY(100);
                        receipt.body.enable = true;
                    }
                }
            });

            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(player.x, player.y, "SYSTEM PURGED!", '#00ff00', 25);
            }

            anyScene.isOverrideActive = false;
        });
    }

    static collectReceipt(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, receipt: Phaser.Physics.Arcade.Sprite) {
        receipt.destroy();
        const anyScene = scene as any;

        anyScene.score += 300;
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "VOTE SECURED", '#00ff00', 15);
        }
    }
}
