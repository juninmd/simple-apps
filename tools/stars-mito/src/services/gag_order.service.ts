import Phaser from 'phaser';

export class GagOrderService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemies: Phaser.Physics.Arcade.Group) {
        const gameScene = scene as any;
        if (gameScene.isGagOrderActive) return;

        gameScene.isGagOrderActive = true;
        gameScene.isSilenced = true; // Player cannot shoot

        if (gameScene.createFloatingText) {
            gameScene.createFloatingText(player.x, player.y - 40, "INFORMATION EMBARGO!", '#ff00ff', 30);
        }
        scene.cameras.main.flash(500, 255, 0, 255); // Magenta flash

        // Add vignette/overlay
        const overlay = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0xff00ff, 0.2).setOrigin(0).setDepth(100);

        // Freeze all current enemies
        const frozenEnemies: any[] = [];
        enemies.getChildren().forEach((enemy: any) => {
            if (enemy && enemy.active) {
                enemy.setData('originalVelX', enemy.body.velocity.x);
                enemy.setData('originalVelY', enemy.body.velocity.y);
                enemy.setVelocity(0, 0);
                enemy.setTint(0xff00ff);
                frozenEnemies.push(enemy);
            }
        });

        // Effect lasts for 10 seconds
        scene.time.delayedCall(10000, () => {
            gameScene.isGagOrderActive = false;
            if (!gameScene.isVacationing) { // Only unsilence if not blocked by other mechanics
                gameScene.isSilenced = false;
            }

            overlay.destroy();

            // Unfreeze surviving enemies
            frozenEnemies.forEach((enemy: any) => {
                if (enemy && enemy.active) {
                    enemy.clearTint();
                    enemy.setVelocity(enemy.getData('originalVelX') || 0, enemy.getData('originalVelY') || 0);
                }
            });

            if (gameScene.createFloatingText) {
                gameScene.createFloatingText(player.x, player.y - 40, "EMBARGO LIFTED", '#00ff00', 20);
            }
        });
    }

    static update(scene: Phaser.Scene, enemies: Phaser.Physics.Arcade.Group) {
        const gameScene = scene as any;
        if (gameScene.isGagOrderActive) {
            // Keep new enemies frozen as they spawn
            enemies.getChildren().forEach((enemy: any) => {
                if (enemy && enemy.active && enemy.body && (enemy.body.velocity.x !== 0 || enemy.body.velocity.y !== 0)) {
                    enemy.setData('originalVelX', enemy.body.velocity.x);
                    enemy.setData('originalVelY', enemy.body.velocity.y);
                    enemy.setVelocity(0, 0);
                    enemy.setTint(0xff00ff);
                }
            });
        }
    }
}
