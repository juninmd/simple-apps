import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class ChronoSmugglerService {
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, activeEnemies: Phaser.Physics.Arcade.Group[], projectiles: Phaser.Physics.Arcade.Group[], dataBytes: Phaser.Physics.Arcade.Group) {
        scene.createFloatingText(player.x, player.y, "CHRONO-SMUGGLER: TIME DILATION!", '#ffd700', 30);
        scene.cameras.main.flash(500, 255, 215, 0); // Gold flash

        // Convert projectiles to data_bytes (representing pix/smuggled goods)
        projectiles.forEach(group => {
            group.children.each((proj: any) => {
                if (proj && proj.active) {
                    const byte = dataBytes.get(proj.x, proj.y, 'data_byte');
                    if (byte) {
                        byte.setActive(true);
                        byte.setVisible(true);
                        byte.body.enable = true;
                        byte.setVelocityY(50);
                    }
                    proj.destroy();
                }
                return true;
            });
        });

        // Set global flag on scene to slow down all new and existing enemies
        (scene as any).isChronoSlowActive = true;

        // Slow down all current enemies
        activeEnemies.forEach(group => {
            group.children.each((enemy: any) => {
                if (enemy && enemy.active && enemy.body) {
                    if (!enemy.getData('originalVy')) {
                        enemy.setData('originalVy', enemy.body.velocity.y);
                        enemy.setData('originalVx', enemy.body.velocity.x);
                    }
                    enemy.setVelocityY(enemy.getData('originalVy') * 0.1);
                    enemy.setVelocityX(enemy.getData('originalVx') * 0.1);
                    enemy.setTint(0xffd700); // Gold tint
                }
                return true;
            });
        });

        // Effect expires after 8 seconds
        scene.time.delayedCall(8000, () => {
            (scene as any).isChronoSlowActive = false;
            activeEnemies.forEach(group => {
                group.children.each((enemy: any) => {
                    if (enemy && enemy.active) {
                        if (enemy.body && enemy.getData('originalVy') !== undefined) {
                            enemy.setVelocityY(enemy.getData('originalVy'));
                            enemy.setVelocityX(enemy.getData('originalVx'));
                        }
                        enemy.clearTint();
                    }
                    return true;
                });
            });
            scene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "TIME NORMALIZED", '#ffd700', 30);
        });
    }
}
