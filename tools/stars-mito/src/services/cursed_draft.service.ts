import Phaser from 'phaser';

export class CursedDraftService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemies: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;

        if (anyScene.isDraftActive) return;
        anyScene.isDraftActive = true;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y - 40, "CURSED DRAFT SIGNED!", '#ff0000', 30);
        }
        scene.cameras.main.shake(300, 0.02);
        scene.cameras.main.flash(300, 255, 0, 0);

        // Turn all current enemies into "allies"
        enemies.getChildren().forEach((enemyObj: any) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy && enemy.active) {
                // Reverse their direction to fly upwards
                if (enemy.body.velocity.y > 0) {
                    enemy.setVelocityY(-Math.abs(enemy.body.velocity.y) * 2);
                }

                // Optional: make them friendly tint
                enemy.setTint(0x00ff00);

                // Set a custom flag so they don't hurt the player anymore (handled in GameScene)
                enemy.setData('converted_ally', true);
            }
        });

        // The Consequence: The System fights back
        scene.time.delayedCall(8000, () => {
            anyScene.isDraftActive = false;

            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 3, "SYSTEM REPRISAL!", '#ff0000', 40);
            }
            scene.cameras.main.shake(500, 0.05);

            // Spawn a heavy response (e.g. Boss or STF probes)
            if (anyScene.spawnBoss && !anyScene.bossActive) {
                anyScene.spawnBoss();
            } else if (anyScene.spawnPatriotTruck) {
                 anyScene.spawnPatriotTruck();
                 anyScene.spawnPatriotTruck();
            }
        });
    }

    static handleOverlap(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite, originalHitFn: Function) {
        // If the enemy was converted, it doesn't hurt the player. We just destroy it or let it fly past.
        if (enemy.getData('converted_ally')) {
            // Friendly bump - maybe destroy enemy but give score
            enemy.destroy();
            const anyScene = scene as any;
            if (anyScene.score !== undefined) {
                 anyScene.score += 50;
                 if (anyScene.scoreText) anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
            }
            if (anyScene.createFloatingText) {
                anyScene.createFloatingText(enemy.x, enemy.y, "ALLY PUSH!", '#00ff00', 15);
            }
            return; // Skip the original hit function
        }

        // Otherwise, standard hit
        originalHitFn(player, enemy);
    }
}
