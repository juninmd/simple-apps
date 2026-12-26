import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class LogisticsCompassService {
    /**
     * Activates the Logistics Compass Mode (Pazuello's logistics allegory).
     * @param scene The GameScene instance.
     * @param player The player sprite.
     */
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite): void {
        scene.isLogisticsInverted = true;

        const x = player.x;
        const y = player.y - 30;
        const text = scene.add.text(x, y, "LOGISTICS INVERTED!", {
            fontSize: '25px',
            color: '#00ff00',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);

        scene.tweens.add({
            targets: text,
            y: y - 50,
            alpha: 0,
            duration: 1500,
            onComplete: () => text.destroy()
        });

        // Revert mode after 10 seconds
        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                scene.isLogisticsInverted = false;
                const revertText = scene.add.text(player.x, player.y - 30, "LOGISTICS RESTORED", {
                    fontSize: '20px',
                    color: '#ffffff',
                    fontStyle: 'bold',
                    stroke: '#000000',
                    strokeThickness: 2
                }).setOrigin(0.5);

                scene.tweens.add({
                    targets: revertText,
                    y: player.y - 50,
                    alpha: 0,
                    duration: 1000,
                    onComplete: () => revertText.destroy()
                });
            }
        });
    }

    /**
     * Update loop to slow enemies.
     * @param scene The GameScene instance.
     * @param enemyGroups List of physics groups containing enemies to slow down.
     */
    static update(scene: GameScene, enemyGroups: Phaser.Physics.Arcade.Group[]): void {
        if (!scene.isLogisticsInverted) return;

        enemyGroups.forEach(group => {
            group.children.each((enemy: any) => {
                if (enemy && enemy.active) {
                    if (enemy.body.velocity.y > 50) {
                        enemy.setVelocityY(50);
                    }
                    if (enemy.body.velocity.y < -50) {
                        enemy.setVelocityY(-50);
                    }
                    if (enemy.body.velocity.x > 50) {
                        enemy.setVelocityX(50);
                    }
                    if (enemy.body.velocity.x < -50) {
                        enemy.setVelocityX(-50);
                    }
                }
                return true;
            });
        });
    }
}
