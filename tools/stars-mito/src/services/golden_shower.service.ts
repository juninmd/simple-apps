import Phaser from 'phaser';

export class GoldenShowerService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, mythicDrops: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isGoldenShowerActive) return;

        (scene as any).isGoldenShowerActive = true;
        (scene as any).createFloatingText(player.x, player.y, "MYTHIC RAIN!", '#ffd700', 35);
        scene.cameras.main.flash(500, 255, 215, 0);
        scene.cameras.main.shake(500, 0.02);

        // Create a shower effect (Orbital Bombardment style)
        const showerTimer = scene.time.addEvent({
            delay: 100,
            callback: () => {
                if (player && player.active) {
                    // Spawn from top right to simulate angled rain
                    const x = Phaser.Math.Between(scene.scale.width / 2, scene.scale.width + 200);
                    const drop = mythicDrops.get(x, -50, 'mythic_drop');
                    if (drop) {
                        drop.setActive(true);
                        drop.setVisible(true);

                        // Steep angle
                        const velX = -Phaser.Math.Between(200, 400);
                        const velY = Phaser.Math.Between(500, 800);
                        drop.setVelocity(velX, velY);

                        // Rotate to match velocity
                        drop.rotation = Math.atan2(velY, velX) + Math.PI / 2;
                        drop.body.enable = true;

                        // Destroy after off screen
                        scene.time.delayedCall(2000, () => {
                            if (drop && drop.active) {
                                drop.destroy();
                            }
                        });
                    }
                }
            },
            callbackScope: this,
            loop: true
        });

        scene.time.delayedCall(8000, () => {
            (scene as any).isGoldenShowerActive = false;
            showerTimer.remove();
            (scene as any).createFloatingText(player.x, player.y, "RAIN SUBSIDED", '#aaaaaa', 25);
        });
    }

    static hitEnemy(scene: Phaser.Scene, drop: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!drop.active || !enemy.active) return;

        const enemyX = enemy.x;
        const enemyY = enemy.y;

        enemy.destroy();
        drop.destroy();

        (scene as any).score += 150;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(enemyX, enemyY, "BATHED!", '#ffd700');

        // Spawn a collectible coin where the enemy died
        if ((scene as any).coins) {
            const coin = (scene as any).coins.get(enemyX, enemyY, 'golden_drop');
            if (coin) {
                coin.setActive(true);
                coin.setVisible(true);
                coin.setVelocityY(100); // Slowly fall like a regular coin
                coin.body.enable = true;
            }
        }
    }
}
