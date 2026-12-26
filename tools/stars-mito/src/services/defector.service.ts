import Phaser from 'phaser';

export class DefectorService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, defectorGroup: Phaser.Physics.Arcade.Group) {
        const defector = defectorGroup.get(player.x, player.y - 50, 'rogue_inquisitor');
        if (defector) {
            defector.setActive(true);
            defector.setVisible(true);
            (defector as any).targetPlayer = player;
            (defector as any).isBetrayer = false; // Initial state: loyal
            (defector as any).betrayalTime = scene.time.now + 10000; // 10 seconds of loyalty
            (defector as any).lastShotTime = 0;
            defector.body.enable = true;

            // Optional visual flair on spawn
            scene.cameras.main.flash(300, 0, 255, 255);
            (scene as any).createFloatingText(player.x, player.y, "INQUISITOR ALLIED!", '#00ffff', 25);
        }
    }

    static update(scene: Phaser.Scene, defectorGroup: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, enemies: Phaser.Physics.Arcade.Group, enemyBullets: Phaser.Physics.Arcade.Group, time: number, playerBullets: Phaser.Physics.Arcade.Group) {
        defectorGroup.children.each((defectorObj: any) => {
            if (defectorObj.active) {
                const defector = defectorObj as Phaser.Physics.Arcade.Sprite;

                // Handle Betrayal Timer
                if (time > (defector as any).betrayalTime && !(defector as any).isBetrayer) {
                    // Decide fate: Betrayal (50%) or Departure (50%)
                    if (Math.random() > 0.5) {
                        // Betrayal
                        (defector as any).isBetrayer = true;
                        defector.setTint(0xff0000); // Turn completely red
                        (scene as any).createFloatingText(defector.x, defector.y, "BETRAYAL!", '#ff0000', 30);
                    } else {
                        // Departure
                        (scene as any).createFloatingText(defector.x, defector.y, "DEPARTING...", '#00ff00', 25);
                        (scene as any).score += 2000;
                        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                        defector.destroy();
                        return true;
                    }
                }

                if (!(defector as any).isBetrayer) {
                    // Loyal Behavior: Orbit player and shoot upwards
                    const targetX = player.x;
                    const targetY = player.y - 60;
                    scene.physics.moveTo(defector, targetX, targetY, 200);

                    if (time > (defector as any).lastShotTime) {
                        const bullet = playerBullets.get(defector.x, defector.y, 'bullet');
                        if (bullet) {
                            bullet.setActive(true);
                            bullet.setVisible(true);
                            bullet.setVelocityY(-600);
                            bullet.setTint(0x00ffff);
                        }
                        (defector as any).lastShotTime = time + 500;
                    }
                } else {
                    // Betrayer Behavior: Attack player
                    scene.physics.moveToObject(defector, player, 150);

                    if (time > (defector as any).lastShotTime) {
                        // Find or use a generic enemy projectile, or create a red bullet
                        const bullet = enemyBullets.get(defector.x, defector.y, 'bullet');
                        if (bullet) {
                            bullet.setTexture('bullet'); // Use bullet texture instead of default for fakeNewsGroup
                            bullet.setActive(true);
                            bullet.setVisible(true);
                            // Aim at player
                            scene.physics.moveToObject(bullet, player, 300);
                            bullet.setTint(0xff0000);
                            // Flag to hurt player
                            (bullet as any).isEnemyBullet = true;
                        }
                        (defector as any).lastShotTime = time + 800;
                    }
                }
            }
            return true;
        });
    }
}
