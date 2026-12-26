import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';
import { DecoyService } from './decoy.service';

export class CoreSyndicateService {
    /**
     * Activates the Syndicate Contract (O Centrão allegory).
     * @param scene The GameScene instance.
     * @param player The player sprite.
     * @param cruisers The group of syndicate cruisers.
     */
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, cruisers: Phaser.Physics.Arcade.Group): void {
        const cruiser = cruisers.get(player.x, scene.scale.height + 50, 'syndicate_cruiser');
        if (cruiser) {
            cruiser.setActive(true);
            cruiser.setVisible(true);
            cruiser.body.enable = true;
            cruiser.setData('isHostile', false);
            cruiser.setData('lastFire', 0);
            cruiser.setVelocityY(-100);

            // Announce contract
            const text = scene.add.text(player.x, player.y - 30, "SYNDICATE CONTRACT SIGNED!", {
                fontSize: '20px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 3
            }).setOrigin(0.5);

            scene.tweens.add({
                targets: text,
                y: player.y - 60,
                alpha: 0,
                duration: 2000,
                onComplete: () => text.destroy()
            });
        }
    }

    /**
     * Updates the syndicate cruiser logic.
     * @param scene The GameScene instance.
     * @param cruisers The group of syndicate cruisers.
     * @param player The player sprite.
     * @param enemies The group of enemies to target.
     * @param bullets Player bullets to use if allied.
     * @param time The current game time.
     */
    static update(
        scene: GameScene,
        cruisers: Phaser.Physics.Arcade.Group,
        player: Phaser.Physics.Arcade.Sprite,
        enemies: Phaser.Physics.Arcade.Group,
        bullets: Phaser.Physics.Arcade.Group,
        time: number
    ): void {
        cruisers.children.each((cruiser: any) => {
            if (cruiser && cruiser.active) {
                // Drain score continuously
                if (time % 100 < 20) {
                    scene.score = Math.floor(scene.score - 1);
                    if (scene.scoreText) scene.scoreText.setText(`SCORE: ${scene.score}`);
                }

                // Check loyalty
                if (scene.score < 0) {
                    if (!cruiser.getData('isHostile')) {
                        cruiser.setData('isHostile', true);
                        cruiser.setTint(0xff0000);

                        const text = scene.add.text(cruiser.x, cruiser.y - 30, "SYNDICATE BETRAYAL!", {
                            fontSize: '20px',
                            color: '#ff0000',
                            fontStyle: 'bold',
                            stroke: '#000000',
                            strokeThickness: 3
                        }).setOrigin(0.5);

                        scene.tweens.add({
                            targets: text,
                            y: cruiser.y - 60,
                            alpha: 0,
                            duration: 1500,
                            onComplete: () => text.destroy()
                        });
                    }
                } else {
                    if (cruiser.getData('isHostile')) {
                        cruiser.setData('isHostile', false);
                        cruiser.clearTint();
                    }
                }

                const isHostile = cruiser.getData('isHostile');
                const lastFire = cruiser.getData('lastFire');

                if (!isHostile) {
                    // Allied behavior: move towards enemies and shoot
                    let closestEnemy: any = null;
                    let closestDist = 9999;

                    enemies.children.each((enemy: any) => {
                        if (enemy && enemy.active) {
                            const dist = Phaser.Math.Distance.Between(cruiser.x, cruiser.y, enemy.x, enemy.y);
                            if (dist < closestDist) {
                                closestDist = dist;
                                closestEnemy = enemy;
                            }
                        }
                        return true;
                    });

                    if (closestEnemy) {
                        scene.physics.moveToObject(cruiser, closestEnemy, 150);

                        if (time > lastFire + 1000) {
                            const bullet = bullets.get(cruiser.x, cruiser.y, 'bullet');
                            if (bullet) {
                                bullet.setActive(true);
                                bullet.setVisible(true);
                                bullet.setTint(0xffd700);
                                scene.physics.moveToObject(bullet, closestEnemy, 600);
                            }
                            cruiser.setData('lastFire', time);
                        }
                    } else {
                        // Hover around player
                        scene.physics.moveTo(cruiser, player.x, player.y + 100, 100);
                    }
                } else {
                    // Hostile behavior: chase player
                    const target = DecoyService.getTarget(scene, player);
                    scene.physics.moveToObject(cruiser, target, 200);
                }

                // Cleanup if offscreen (far bottom)
                if (cruiser.y > scene.scale.height + 200) {
                    cruiser.destroy();
                }
            }
            return true;
        });
    }

    /**
     * Handle bullet collision when cruiser is hostile.
     * @param cruiser The syndicate cruiser.
     * @param bullet The player's bullet.
     */
    static hitByPlayer(cruiser: Phaser.Physics.Arcade.Sprite, bullet: Phaser.Physics.Arcade.Image): void {
        if (cruiser.getData('isHostile')) {
            bullet.destroy();
            cruiser.destroy();
        }
    }
}
